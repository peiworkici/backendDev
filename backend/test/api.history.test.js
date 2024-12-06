import app from '../src/app.js';
import request from "supertest";
import { expect } from "chai";
import { describe } from "mocha";

let token = null;
let invalidId = 'invalidId';
before(async () => {
    let response = await request(app)
        .post('/login/')
        .send({
            email: "abc@example.com",
            password: "12345"
        });
    token = response.body.token;
});

//get the histpry of the user authentify by the token

describe('GET /api/users/history/', function () {
    it('should correctly return the history of the user', async () => {
        let response = await request(app)
            .get('/api/users/history/')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.history).to.be.an('array');
    });

    it('should return 401 because no token', async () => {
        let response = await request(app)
            .get('/api/users/history/');
        expect(response.statusCode).to.be.equal(401);
        expect(response.body.error).to.be.equal('You have to specify a token. You can get that by login');
    });

    // we can mocked a fake history where the is a problem
    // it('should return 500 if problem in data', async () => {
    //     let response = await request(app)
    //         .get('/api/users/history/')
    //         .set('Authorization', 'Bearer ' + token);
    //     expect(response.statusCode).to.be.equal(500);
    //     expect(response.body.error).to.be.equal('Failed to get the history');
    // });
});
