import app from '../src/app.js';
import request from 'supertest';
import { expect } from 'chai';
//import user from '../src/controllers/user.js';

describe('POST /register/', function () {
    it('should correctly register a new user.', async () => {
        const firstName = "carmelle";
        const lastName = "Belle";
        const email = "abcdef@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });

        expect(response.statusCode).to.be.equal(201);
        expect(response.body.message).to.be.equal("User created !");
    });

    it('should not correctly register a new user, because the email is already exsiting.', async () => {
        const firstName = "carmelle";
        const lastName = "Belle";
        const email = "abcdef@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });

        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal("User already exist");
    });

    it('should not correctly register a new user, because the email is in wrong format.', async () => {
        const firstName = "carmelle";
        const lastName = "Belle";
        const email = "abcde@@@@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });

        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal("Invalid email format. Please specify a valid email");

    });

    it('should not correctly register a new user, because the request is missing parameter.', async () => {
        const firstName = "Carmelle";
        const lastName = "Belle";
        const email = "abcde@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/register/')
            .send({
                //firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });

        let response1 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                //lastName: lastName,
                email: email,
                password: password
            });
        let response2 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                //email: email,
                password: password
            });
        let response3 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                //password: password
            });

        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal("Missing parameters");
        expect(response1.statusCode).to.be.equal(400);
        expect(response1.body.message).to.be.equal("Missing parameters");
        expect(response2.statusCode).to.be.equal(400);
        expect(response2.body.message).to.be.equal("Missing parameters");
        expect(response3.statusCode).to.be.equal(400);
        expect(response3.body.message).to.be.equal("Missing parameters");
    });

  /*500*/
});


describe('POST /login/', function () {
    it('should correctly login user, returns a token used for futher request upon successful login.', async () => {
        const email = "abcdef@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/login/')
            .send({
                email: email,
                password: password
            });

        expect(response.statusCode).to.be.equal(200);
    });

    it('should not correctly login user, due to missing input parameter.', async () => {
        const email = "abc@pro.fr";
        const password = "123456";

        let response = await request(app)
            .post('/login/')
            .send({
                //email: email,
                password: password
            });
        let response1 = await request(app)
            .post('/login/')
            .send({
                email: email,
                //password: password
            });

        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal('Missing parameters: you must specified the email and password');
        expect(response1.statusCode).to.be.equal(400);
        expect(response1.body.message).to.be.equal('Missing parameters: you must specified the email and password');

    });


    it('should not correctly login user, due to wrong password/email.', async () => {
        const email = "abc@pro.fr";
        const password = "12345689101112";

        const email1 = "abcdefghij@pro.fr";
        const password1 = "123456";

        let response = await request(app)
            .post('/login/')
            .send({
                email: email,
                password: password
            });
        let response1 = await request(app)
            .post('/login/')
            .send({
                email: email1,
                password: password1
            });

        expect(response.statusCode).to.be.equal(401);
        expect(response.body.message).to.be.equal('Wrong email/password');
        expect(response1.statusCode).to.be.equal(401);
        expect(response1.body.message).to.be.equal('Wrong email/password');

    });
});


describe('Get /api/users/', function () {

    it("should correctly retrieve a user's profile ", async () => {
        let token = null;
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: "abcdef@pro.fr",
                password: "123456"
            });
        token = response_login.body.token;

        let user = ({
            email: "abcdef@pro.fr",
            firstName: "carmelle",
            lastName: "Belle"
        });
        let response_get = await request(app)
            .get('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_get.statusCode).to.be.equal(200);
        expect(response_get.body.user).to.include(user);

    });

    it("should not correctly retrieve a user's profile, due to not find user ", async () => {
        let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzM0MDU2NDYsImV4cCI6MTczMzQ5MjA0Nn0.JjSYhKwRZZNt9EW_p1ureJOZFAZaWRZ1X4WeaB2w48Q";
        let response_get = await request(app)
            .get('/api/users/')
            .set('Authorization', 'Bearer ' + token);

        expect(response_get.statusCode).to.be.equal(401);
        //expect(response_get.body.message).to.be.equal("Can't find user with this token");

    });
});

describe('Put /api/users/', function () {
    it("should correctly update a user's profile. ", async () => {
        let token = null;
        const firstName = "carmelleee";
        const lastName = "Belleee";
        const email = "abcdef@pro.fr";
        const password = "123456";
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: "abcdef@pro.fr",
                password: "123456"
            });
        token = response_login.body.token;

        let response_update = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });
        expect(response_update.statusCode).to.be.equal(201);
        expect(response_update.body.message).to.be.equal('User information updated successfully'); 
    });
 /* 400, 500*/
});

describe('Delete /api/users/', function () {
    it("should correctly delete a user's profile ", async () => {
        let token = null;
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: "abcdef@pro.fr",
                password: "123456"
            });
        token = response_login.body.token;
        let response_delete = await request(app)
            .delete('/api/users/')
            .set('Authorization', 'Bearer ' + token);

        expect(response_delete.statusCode).to.be.equal(200);
        expect(response_delete.body.message).to.be.equal('User Deleted!');

    });

    it("should not correctly delete a user's profile, due to not validate token ", async () => {
        let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzM0MDU2NDYsImV4cCI6MTczMzQ5MjA0Nn0.JjSYhKwRZZNt9EW_p1ureJOZFAZaWRZ1X4WeaB2w48Q";
        let response_delete = await request(app)
            .delete('/api/users/')
            .set('Authorization', 'Bearer ' + token);

        expect(response_delete.statusCode).to.be.equal(401);
        //  expect(response_delete.body.message).to.be.equal("Can't find user with this token");
    });
});




