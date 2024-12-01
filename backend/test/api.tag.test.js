import app from '../src/app.js';
import request from 'supertest';
import { expect, should } from 'chai';
//import { describe } from 'mocha';

//before eacch test, we should have a token. so login first , get the token, then use it in the other tests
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

describe('GET /api/tags/', function () {
    it('should correctly return all tags', async () => {
        let response = await request(app)
            .get('/api/tags/')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.tags).to.be.an('array');
        //expect(response.body.tags).to.be.length(6);
        expect(response.body.tags[0]).to.have.property('name');        
        expect(response.body.tags).to.deep.include({ _id: '6745650bdd2cafe9533fd265', name: 'divertissement' });

    });
    
    it('should return 401 because no token', async () => {
        let response = await request(app)
            .get('/api/tags/');
        expect(response.statusCode).to.be.equal(401);
        expect(response.body.error).to.be.equal('You have to specify a token. You can get that by login');
    });

    it('should return 401 because invalid token', async () => {
        let response = await request(app)
            .get('/api/tags/')
            .set('Authorization', 'Bearer ' + 'invalidToken');
        expect(response.statusCode).to.be.equal(401);
        expect(response.body.error).to.be.equal('jwt malformed');
    });
});

describe('GET /api/tags/:id/', function () {
    let validTagId = '6745650bdd2cafe9533fd265',
        notFoundTagId = '6745650bdd2cafe9533fd266';

    it('should correctly return a tag by id', async () => {
        let response = await request(app)
            .get('/api/tags/' + validTagId)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.tag.name).to.be.equal('divertissement');
    });

    it('should return 404 because tag not found', async () => {
        let response = await request(app)
            .get('/api/tags/' + notFoundTagId)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Tag not found');
    });
    
    it('should return 400 because tag id not specified or is space', async () => {
        let response = await request(app)
            .get('/api/tags/ /')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a tagId');
    });

    it('should return 500 because tag id is invalid', async () => {
        let response = await request(app)
            .get('/api/tags/' + invalidId)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(500);
        expect(response.body.error.name).to.be.equal('CastError');
        expect(response.body.message).to.be.equal('Failed to get the tag');
    });
});

describe('GET /api/videos/:videoId/tags/', function () {
    let validVideoId = '673fc4c839997f9f01cfacb1',
        notFoundVideoId = '673fc4c839997f9f01cfacb2';
    it('should correctly return tags of a video', async () => {
        let response = await request(app)
            .get(`/api/videos/${validVideoId}/tags/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.tags).to.be.an('array');
        //expect(response.body.tags).to.be.length(1);
        expect(response.body.tags).to.include('divertissement');
    });

    it('should return not correctly return tags of a video because video Id not specified or is space', async () => {
        let response = await request(app)
            .get(`/api/videos/ /tags/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a videoId');
    });

    it('should return not correctly return tags of a video because video not found', async () => {
        let response = await request(app)
            .get(`/api/videos/${notFoundVideoId}/tags/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Video not found');
    });

    it('should return not correctly return tags of a video because video id is invalid', async () => {
        let response = await request(app)
            .get(`/api/videos/${invalidId}/tags/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(500);
        expect(response.body.error.name).to.be.equal('CastError');
        expect(response.body.message).to.be.equal('Failed to get the video tags');
    });
});