import app from '../src/app.js';
import request from 'supertest';
import {expect} from 'chai';
import { describe } from 'mocha';
//request = supertest;
describe('POST /register/', function() {
    it('should correctly register a new user.', async() => {
      /*  "firstName": "string",
        "lastName": "string",
        "email": "string",
        "password": "string"
      */
        const firstName="carmelle";
        const lastName="Belle";
        const email="abcde@pro.fr";
        const password="123456";

        let response = await request(app)
            .post('/register/')
            .send({
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            })
            /*.then(response => {
                return response;
        });*/
  
        expect(response.statusCode).to.be.equal(201);
        expect(response.body.message).to.be.equal("User created !");
   });

   it('should not correctly register a new user, because the email is already exsiting.', async() => {
    /*  "firstName": "string",
      "lastName": "string",
      "email": "string",
      "password": "string"
    */
      const firstName="carmelle";
      const lastName="Belle";
      const email="abcde@pro.fr";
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
    it('should not correctly register a new user, because the email is already exsiting.', async() => {
      /*  "firstName": "string",
        "lastName": "string",
        "email": "string",
        "password": "string"
      */
        const firstName="carmelle";
        const lastName="Belle";
        const email="abcde@pro.fr";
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
    }); 

