import app from '../src/app.js';
import request from 'supertest';
import { expect } from 'chai';
import { describe, before, it } from 'mocha';

// before eacch test, we should have a token. 
// So we login first , get the token, then use it in the other tests
let token = null;
let notUserToken = null;
const invalidId = 'invalidId';
const validVideoId = '673fc4c839997f9f01cfacb1',
    notFoundVideoId = '673fc4c839997f9f01cfacb2';

const contentTest = 'Good video';
let commentIdTest = null;
before(async () => {
    let response = await request(app)
        .post('/login/')
        .send({
            email: 'abc@example.com',
            password: '12345'
        });
    token = response.body.token;
});

before(async () => {
    let response = await request(app)
        .post('/login/')
        .send({
            email: 'hello@exemple.com',
            password: '12345'
        });
    notUserToken = response.body.token;
});

describe('POST /api/videos/:videoId/comments/', function () {
    it('should correctly add a comment to a video', async () => {
        let response = await request(app)
            .post(`/api/videos/${validVideoId}/comments/`)
            .set('Authorization', 'Bearer ' + token)
            .send({ content: contentTest });
        expect(response.statusCode).to.be.equal(201);
        expect(response.body.message).to.be.equal('Comment successfully added to the video');
    });

    it('should return 400 because video not found', async () => {
        let response = await request(app)
            .post(`/api/videos/${notFoundVideoId}/comments/`)
            .set('Authorization', 'Bearer ' + token)
            .send({ content: contentTest });
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Video not found');
    });

    it('should return 400 because content not specified', async () => {
        let response = await request(app)
            .post(`/api/videos/${validVideoId}/comments/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a content of the comment and the videoId');
    });

});

describe('GET /api/videos/:videoId/comments/', function () {
    it('should correctly return all comments about a video', async () => {
        let response = await request(app)
            .get(`/api/videos/${validVideoId}/comments/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.comments).to.be.an('array');
        const comment = response.body.comments.find(comment => comment.content === contentTest);
        expect(comment.content).to.be.equal(contentTest);
        commentIdTest = comment.id;
    });

    it('should return 400 because videoId not specified or is a space', async () => {
        let response = await request(app)
            .get('/api/videos/ /comments/')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a videoId');
    });

    it('should return 404 because video not found', async () => {
        let response = await request(app)
            .get(`/api/videos/${notFoundVideoId}/comments/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Video not found');
    });

    it('should return 500 because video id is invalid', async () => {
        let response = await request(app)
            .get(`/api/videos/${invalidId}/comments/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(500);
        expect(response.body.error.name).to.be.equal('CastError');
        expect(response.body.message).to.be.equal('Failed to get the video comments');
    });

    it('should return 401 because no token', async () => {
        let response = await request(app)
            .get(`/api/videos/${validVideoId}/comments/`);
        expect(response.statusCode).to.be.equal(401);
        expect(response.body.error).to.be.equal('You have to specify a token. You can get that by login');
    });

});

describe('GET /api/comments/:commentId/', function () {
    let notFoundCommentId = '67497dd852b4bb239b193168';
    it('should correctly return a comment by id', async () => {
        let response = await request(app)
            .get(`/api/comments/${commentIdTest}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.comment.content).to.be.equal(contentTest);
        expect(response.body.comment.videoId).to.be.equal(validVideoId);
        expect(response.body.comment).to.have.property('userId');
    });

    it('should return 400 because commentId not specified or is a space', async () => {
        let response = await request(app)
            .get('/api/comments/ /')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a commentId');
    });

    it('should return 404 because comment not found', async () => {
        let response = await request(app)
            .get(`/api/comments/${notFoundCommentId}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Comment not found');
    });

    it('should return 500 because comment id is invalid', async () => {
        let response = await request(app)
            .get(`/api/comments/${invalidId}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(500);
        expect(response.body.error.name).to.be.equal('CastError');
        expect(response.body.message).to.be.equal('Failed to get the comment');
    });
});

describe('DELETE /api/comments/:commentId/', function () {
    it('should correctly delete a comment by id', async () => {
        let response = await request(app)
            .delete(`/api/comments/${commentIdTest}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(200);
        expect(response.body.message).to.be.equal('Comment successfully deleted');
    });

    it('should return 400 because commentId not specified or is a space', async () => {
        let response = await request(app)
            .delete('/api/comments/ /')
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(400);
        expect(response.body.error).to.be.equal('Missing parameters: You must provide a commentId');
    });

    it('should return 404 because comment not found', async () => {
        let response = await request(app)
            .delete(`/api/comments/${commentIdTest}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(404);
        expect(response.body.error).to.be.equal('Comment not found');
    });

    it('should return 500 because comment id is invalid', async () => {
        let response = await request(app)
            .delete(`/api/comments/${invalidId}/`)
            .set('Authorization', 'Bearer ' + token);
        expect(response.statusCode).to.be.equal(500);
        expect(response.body.error.name).to.be.equal('CastError');
        expect(response.body.message).to.be.equal('Failed to delete the comment');
    });

    it('should return 403 because user is not allowed to delete this comment', async () => {
        let id = '67497dd852b4bb239b193167';
        let response = await request(app)
            .delete(`/api/comments/${id}/`)
            .set('Authorization', 'Bearer ' + notUserToken);
        expect(response.statusCode).to.be.equal(403);
        expect(response.body.error).to.be.equal('You are not allowed to delete this comment');
    });

});


