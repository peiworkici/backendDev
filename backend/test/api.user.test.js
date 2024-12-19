import app from '../src/app.js';
import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';

const firstName = 'carmelle';
const lastName = 'Belle';
const email = 'abcdef@pro.fr';
const password = '123456';

describe('POST /register/', function () {
    it('should correctly register a new user.', async () => {
        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });
        expect(response.statusCode).to.be.equal(201);
        expect(response.body.message).to.be.equal('User created !');
    });

    it('should not correctly register a new user, because the email is already exsiting.', async () => {
        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal('User already exist');
    });

    it('should not correctly register a new user, because the email is in wrong format.', async () => {
        const emailwrong = 'abcde@@@@pro.fr';
        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: emailwrong,
                password: password
            });
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal('Invalid email format. Please specify a valid email');
    });

    it('should not correctly register a new user, because the request is missing parameter.', async () => {
        let response_noFName = await request(app)
            .post('/register/')
            .send({
                // firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            });
        let response_noLName = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                // lastName: lastName,
                email: email,
                password: password
            });
        let response_noEmail = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                // email: email,
                password: password
            });
        let response_noPassword = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                // password: password
            });
        expect(response_noFName.statusCode).to.be.equal(400);
        expect(response_noFName.body.message).to.be.equal('Missing parameters');
        expect(response_noLName.statusCode).to.be.equal(400);
        expect(response_noLName.body.message).to.be.equal('Missing parameters');
        expect(response_noEmail.statusCode).to.be.equal(400);
        expect(response_noEmail.body.message).to.be.equal('Missing parameters');
        expect(response_noPassword.statusCode).to.be.equal(400);
        expect(response_noPassword.body.message).to.be.equal('Missing parameters');
    });

  /*500*/
});


describe('POST /login/', function () {
    it('should correctly login user, returns a token used for futher request upon successful login.', async () => {
        let response = await request(app)
            .post('/login/')
            .send({
                email: email,
                password: password
            });
        expect(response.statusCode).to.be.equal(200);
        expect(response.body).to.have.property('token');
    });

    it('should not correctly login user, due to missing input parameter.', async () => {
        let response = await request(app)
            .post('/login/')
            .send({
                // email: email,
                password: password
            });
        let response1 = await request(app)
            .post('/login/')
            .send({
                email: email,
                // password: password
            });
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal('Missing parameters: you must specified the email and password');
        expect(response1.statusCode).to.be.equal(400);
        expect(response1.body.message).to.be.equal('Missing parameters: you must specified the email and password');
    });

    it('should not correctly login user, due to wrong password/email.', async () => {
        const passwordbad = '12345689101112';
        const emailbad = 'abcdefghij@pro.fr';
        let response_badPassword = await request(app)
            .post('/login/')
            .send({
                email: email,
                password: passwordbad
            });
        let response_badEmail = await request(app)
            .post('/login/')
            .send({
                email: emailbad,
                password: password
            });
        expect(response_badPassword.statusCode).to.be.equal(401);
        expect(response_badPassword.body.message).to.be.equal('Wrong email/password');
        expect(response_badEmail.statusCode).to.be.equal(401);
        expect(response_badEmail.body.message).to.be.equal('Wrong email/password');
    });
});


describe('Get /api/users/', function () {
    it("should correctly retrieve a user's profile ", async () => {
        let token = null;
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: 'abcdef@pro.fr',
                password: '123456'
            });
        token = response_login.body.token;

        let user = ({
            email: 'abcdef@pro.fr',
            firstName: 'carmelle',
            lastName: 'Belle'
        });
        let response_get = await request(app)
            .get('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_get.statusCode).to.be.equal(200);
        expect(response_get.body.user).to.include(user);
    });
    it("should not correctly retrieve a user's profile, due to wrong format of the token ", async () => {
        let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzM0MDU2NDYsIm';
        let response_get = await request(app)
            .get('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_get.statusCode).to.be.equal(401);
        expect(response_get.body.error).to.be.equal('jwt malformed');
    });

    it("should not correctly retrieve a user's profile, due to invalid token ", async () => {
        let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzM0MDU2NDYsImV4cCI6MTczMzQ5MjA0Nn0.JjSYhKwRZZNt9EW_p1ureJOZFAZaWRZ1X4WeaB2w49Q';
        let response_get = await request(app)
            .get('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_get.statusCode).to.be.equal(401);
        expect(response_get.body.error).to.be.equal('invalid signature');
    });
});

describe('Put /api/users/', function () {
    it("should correctly update a user's profile. ", async () => {
        let token = null;
        const firstName_new = 'carmelleee';
        const lastName_new = 'Belleee';
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: 'abcdef@pro.fr',
                password: '123456'
            });
        token = response_login.body.token;

        let response_update = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName_new,
                lastName: lastName_new,
                email: email,
                password: password
            });
        expect(response_update.statusCode).to.be.equal(201);
        expect(response_update.body.message).to.be.equal('User information updated successfully'); 
    });

    it("should not correctly update a user's profile, due to missing parameter ", async () => {
        let token = null;
        const firstName_new = 'carmelleee';
        const lastName_new = 'Belleee';

        let response_login = await request(app)
            .post('/login/')
            .send({
                email: 'abcdef@pro.fr',
                password: '123456'
            });
        token = response_login.body.token;
        let response_update_noFName = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                // firstName: firstName_new,
                lastName: lastName_new,
                email: email,
                password: password
            });
        let response_update_noLName = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName_new,
                // lastName: lastName_new,
                email: email,
                password: password
            });
        let response_update_noEmail = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName_new,
                lastName: lastName_new,
                // email: email,
                password: password
            });
        let response_update_noPassword = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName_new,
                lastName: lastName_new,
                email: email,
                // password: password
            });
        expect(response_update_noFName.statusCode).to.be.equal(400);
        expect(response_update_noFName.body.message).to.be.equal('Missing parameters'); 
        expect(response_update_noLName.statusCode).to.be.equal(400);
        expect(response_update_noLName.body.message).to.be.equal('Missing parameters'); 
        expect(response_update_noEmail.statusCode).to.be.equal(400);
        expect(response_update_noEmail.body.message).to.be.equal('Missing parameters'); 
        expect(response_update_noPassword.statusCode).to.be.equal(400);
        expect(response_update_noPassword.body.message).to.be.equal('Missing parameters'); 
    });

    it("should not correctly update a user's profile, due to user not exist ", async () => {   
        const firstName_new = 'carmelleee';
        const lastName_new = 'Belleee';
        let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzUyMThhZjkyYWUyNjMxMDM5ZDVjNmIiLCJpYXQiOjE3MzM3MDIwNzgsImV4cCI6MTczMzc4ODQ3OH0.GDYIXNVQwn8-hsp4-CE-OBomNkC0Cov7LDdiX1MFKUa';

        let response_update = await request(app)
            .put('/api/users/')
            .set('Authorization', 'Bearer ' + token)
            .send({
                firstName: firstName_new,
                lastName: lastName_new,
                email: email,
                password: password
            });
        expect(response_update.statusCode).to.be.equal(401);
        expect(response_update.body.error).to.be.equal('invalid signature');
    });
 /*500*/
});

describe('Delete /api/users/', function () {
    it("should correctly delete a user's profile ", async () => {
        let token = null;
        let response_login = await request(app)
            .post('/login/')
            .send({
                email: 'abcdef@pro.fr',
                password: '123456'
            });
        token = response_login.body.token;
        let response_delete = await request(app)
            .delete('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_delete.statusCode).to.be.equal(200);
        expect(response_delete.body.message).to.be.equal('User Deleted!');
    });

    it("should not correctly delete a user's profile, due to not validate token ", async () => {
        let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9*eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzM0MDU2NDYsImV4cCI6MTczMzQ5MjA0Nn0.JjSYhKwRZZNt9EW_p1ureJOZFAZaWRZ1X4WeaB2w48Q';
        let response_delete = await request(app)
            .delete('/api/users/')
            .set('Authorization', 'Bearer ' + token);
        expect(response_delete.statusCode).to.be.equal(401);
        expect(response_delete.body.error).to.be.equal('jwt malformed');
    });

    it("should not correctly delete a user's profile, due to user not exist ", async () => {
        let token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzU2Mjk2YzFlMmYyYTk0NGY3YTFiNjciLCJpYXQiOjE3MzM3MDM0NjYsImV4cCI6MTczMzc4OTg2Nn0.9lK5gbLkgySu_CIdHRews4n_oxayt7AdvQlRFqvXMk0';
        let response_delete = await request(app)
            .delete('/api/users/')
            .set('Authorization', 'Bearer ' + token);

        expect(response_delete.statusCode).to.be.equal(401);
        expect(response_delete.body.error).to.be.equal('invalid signature');
    });
});



