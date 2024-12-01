import app from '../src/app.js';
import request from 'supertest';
import {expect} from 'chai';
//import user from '../src/controllers/user.js';
//import { beforeEach } from 'mocha';
//import {describe} from 'mocha';


describe('POST /register/', function() {
    it('should correctly register a new user.', async() => {
        const firstName="carmelle";
        const lastName="Belle";
        const email="abc@pro.fr";
        const password="123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            })
  
        expect(response.statusCode).to.be.equal(201);
        expect(response.body.message).to.be.equal("User created !");
   });

   it('should not correctly register a new user, because the email is already exsiting.', async() => {
      const firstName="carmelle";
      const lastName="Belle";
      const email="abc@pro.fr";
      const password="123456";

      let response = await request(app)
          .post('/register/')
          .send({
              firstName: firstName,
              lastName: lastName,
              email: email,
              password: password
          })
         
      expect(response.statusCode).to.be.equal(400);
      expect(response.body.message).to.be.equal("User already exist");
 });

    it('should not correctly register a new user, because the email is in wrong format.', async() => {
        const firstName="carmelle";
        const lastName="Belle";
        const email="abcde@@@@pro.fr";
        const password="123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            })
          
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal("Invalid email format. Please specify a valid email");

    });

    it('should not correctly register a new user, because the request is missing parameter.', async() => {
        const firstName="Carmelle";
        const lastName="Belle";
        const email="abcde@pro.fr";
        const password="123456";

        let response = await request(app)
            .post('/register/')
            .send({
                //firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            })
        
            let response1 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                //lastName: lastName,
                email: email,
                password: password
            })
            let response2 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                //email: email,
                password: password
            })
            let response3 = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                //password: password
            })
           
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.message).to.be.equal("Missing parameters");
        expect(response1.statusCode).to.be.equal(400);
        expect(response1.body.message).to.be.equal("Missing parameters");
        expect(response2.statusCode).to.be.equal(400);
        expect(response2.body.message).to.be.equal("Missing parameters");
        expect(response3.statusCode).to.be.equal(400);
        expect(response3.body.message).to.be.equal("Missing parameters");
    });

/*!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
status(500) need to implement
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
*/    
    }); 






    describe('POST /login/', function() {
        it('should correctly login user, returns a token used for futher request upon successful login.', async() => {
            const email="abcde@pro.fr";
            const password="123456";
    
            let response = await request(app)
                .post('/login/')
                .send({
                    email: email,
                    password: password
                })
      
            expect(response.statusCode).to.be.equal(200);
            //here not sure if should compare the token!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
 //           expect(response.body.token).to.be.equal("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NzQ4ZmEyYTZlY2RiYjdhNzQ3NTE4MGYiLCJpYXQiOjE3MzMwNjc5NTYsImV4cCI6MTczMzE1NDM1Nn0.gzwaaiTGdLDGOC1TEQygiE40bvBlMHB34H2duMIRTqE");
       });

        it('should not correctly login user, due to missing input parameter.', async() => {
            const email="abcde@pro.fr";
            const password="123456";
    
            let response = await request(app)
                .post('/login/')
                .send({
                    //email: email,
                    password: password
                })
                let response1 = await request(app)
                .post('/login/')
                .send({
                    email: email,
                    //password: password
                })
      
            expect(response.statusCode).to.be.equal(400);
            expect(response.body.message).to.be.equal('Missing parameters: you must specified the email and password' );
            expect(response1.statusCode).to.be.equal(400);
            expect(response1.body.message).to.be.equal('Missing parameters: you must specified the email and password' );

       });
    });


        it('should not correctly login user, due to wrong password/email.', async() => {
        const email="abc@pro.fr";
        const password="12345689101112";

        const email1="abcdefghij@pro.fr";
        const password1="123456";

        let response = await request(app)
            .post('/login/')
            .send({
                email: email,
                password: password
            })
        let response1 = await request(app)
            .post('/login/')
            .send({
                email: email1,
                password: password1
            })
  
        expect(response.statusCode).to.be.equal(401);
        expect(response.body.message).to.be.equal('Wrong email/password');
        expect(response1.statusCode).to.be.equal(401);
        expect(response1.body.message).to.be.equal('Wrong email/password');
   });
   
 

   describe('Get /api/users/', function() {
  //  let token=null;
 /*   beforeEach(async () => {
        let response = await request(app)
            .post('/login/')
            .send({
                email: "abcde@pro.fr",
                password: "123456"
            });
         token = response.body.token;
         return response;
    });*/
            it("should correctly retrieve a user's profile ", async() => {
                let token=null;
                let response = await request(app)
                .post('/login/')
                .send({
                    email: "abcde@pro.fr",
                    password: "123456"
                })
                token = response.body.token;
                
                let user=({
                    email: "abcde@pro.fr",
                    firstname: "carmelle",
                    lastname: "Belle"
                });
    //            console.log(token);
                let response1 = await request(app)
                    .get('/api/users/')
                    .set('Authorization', 'Bearer '+token)
                    .timeout(10000);
                console.log(token);
                expect(response1.statusCode).to.be.equal(200);
                expect(response1.json).to.be.equal({user});
 
            });
        });

/*

    describe('Put /api/users/', function() {
        it("should correctly update a user's profile. ", async() => {
   
            let response = await request(app)
                .post('/api/users/')
               
                })
      
            expect(response.statusCode).to.be.equal(200);
            expect(response.body.message).to.be.equal('');
       });


       describe('Delete /api/users/', function() {
        it("should correctly delete a user's profile ", async() => {
   
            let response = await request(app)
                .post('/api/users/')
                
                })
      
            expect(response.statusCode).to.be.equal(200);
            expect(response.body.message).to.be.equal('');
       });
  
*/