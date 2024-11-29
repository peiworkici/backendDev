import app from '../src/app.js';
import request from 'supertest';
import {expect} from 'chai';
import { describe } from 'mocha';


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







    describe.only('POST /login/', function() {
/* need to implement!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
        it('should correctly login user, returns a token used for futher request upon successful login.', async() => {
            const email="abc@pro.fr";
            const password="123456";
    
            let response = await request(app)
                .post('/login/')
                .send({
                    //email: email,
                    password: password
                })
      
            expect(response.statusCode).to.be.equal(200);
            expect(response.body.token).to.be.equal('');
       });
*/
        it('should not correctly login user, due to missing input parameter.', async() => {
            const email="abc@pro.fr";
            const password="123456";
    
            let response = await request(app)
                .post('/login/')
                .send({
                    //email: email,
                    password: password
                })
                let response2 = await request(app)
                .post('/login/')
                .send({
                    email: email,
                    //password: password
                })
      
            expect(response.statusCode).to.be.equal(400);
            expect(response.body.message).to.be.equal('Missing parameters: you must specified the email and password');
       });


 /*      it.only('should not correctly login user, due to wrong password/email.', async() => {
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
   */




/*   describe('Get /api/users/', function() {
            it("should correctly Retrieve a user's profile ", async() => {
       
                let response = await request(app)
                    .post('/login/')
                   
                    })
          
                expect(response.statusCode).to.be.equal(200);
                expect(response.body.message).to.be.equal('');
           });
        });

*/

    }); 