import app from '../src/app.js';
import request from 'supertest';
import { expect } from 'chai';

let token = null;
let notUserToken = null;
const invalidId = 'invalidId';
const validVideoId = '673fc4c839997f9f01cfacb1',
  notFoundVideoId = '673fc4c839997f9f01cfacb2';

before(async () => {
  let response = await request(app)
    .post('/login/')
    .send({
      email: "abc@example.com",
      password: "12345"
    });
  token = response.body.token;
});

before(async () => {
  let response = await request(app)
    .post('/login/')
    .send({
      email: "hello@exemple.com",
      password: "12345"
    });
  notUserToken = response.body.token;
});

describe("GET /api/videos", function () {
  it("Should return all videos of the database", async () => {
    let response = await request(app)
      .get(`/api/videos`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(200);
    expect(response.body.result).to.be.an('array');
    expect(response.body.result[0]).to.include({
      id: '673fc4c839997f9f01cfacb1',
      name: 'Jujutsu Kaisen',
    });
  });

  it("Get videos by sorting by popularity", async function () {
    let response = await request(app)
      .get(`/api/videos`)
      .set('Authorization', 'Bearer ' + token)
      .query({ "sort": "popular" })
      .query({ "tagName": "maths" })
      .query({ "search": "Esperance" });

    expect(response.body.result[0]).to.include({
      id: '6745683a13457244f960dfbd',
      name: 'Esperance conditionnelle',
    });
  });

  it("Get videos by sorting by recentness", async function () {
    let response = await request(app)
      .get(`/api/videos`)
      .set('Authorization', 'Bearer ' + token)
      .query({ "sort": "recent" });

    expect(response.body.result[0]).to.include({
      id: '674568a713457244f960dfbe',
      name: 'Pointeurs',
      numOfView: 5476
    });
  });
});

describe("GET /api/videos/:videoId/", function () {
  it("Should retrieve a specific video", async () => {
    let response = await request(app)
      .get(`/api/videos/${validVideoId}`)
      .set('Authorization', 'Bearer ' + token);

    expect(response.statusCode).to.be.equal(200);
    expect(response.body.video).to.deep.include({
      _id: '673fc4c839997f9f01cfacb1',
      name: 'Jujutsu Kaisen',
      description: 'Gojo le plus classe',
      url: 'gojo.com',
      addedAt: '2024-11-22T11:58:37.374Z',
      tags: ['6745650bdd2cafe9533fd265']
    });
  });

  it("Should return 400 due to missing videoId", async () => {
    let response = await request(app)
      .get(`/api/videos/ /`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(400);
    expect(response.body.error).to.be.equal("Missing parameters: You must provide a videoId");
  });

  it("should return 500 because video id is invalid", async () => {
    let response = await request(app)
      .get(`/api/videos/${invalidId}`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(500);
    expect(response.body.error.name).to.be.equal('CastError');
    expect(response.body.message).to.be.equal('Failed to get the video');
  });

  it("Shouldn't retrieve a video", async () => {
    let response = await request(app)
      .get(`/api/videos/${notFoundVideoId}`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(404);
  });
});


describe("GET /api/users/likes/videos/", function () {
  it("Should retrieve all liked video by the user", async () => {
    let response = await request(app)
      .get(`/api/users/likes/videos/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });
    expect(response.statusCode).to.be.equal(200);
    expect(response.body.videos).to.be.an("array");
  });

  it("Should return an error due to missing parameter", async () => {
    let response = await request(app)
      .get(`/api/users/likes/videos/`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(400);
    expect(response.body.error).to.be.equal("Missing parameters: You must provide isLike in the query");
  });
});

describe("GET /api/videos/:videoId/like/", function () {
  it("Should return the number of like for a specific video", async () => {
    let response = await request(app)
      .get(`/api/videos/${validVideoId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });
    expect(response.statusCode).to.be.equal(200);
    expect(response.body.numOfLike).to.be.equal(101);
  });

  it("Should return the number of dislike for a specific video", async () => {
    let response = await request(app)
      .get(`/api/videos/${validVideoId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': false });
    expect(response.statusCode).to.be.equal(200);
    expect(response.body.numOfDislike).to.be.equal(30);
  });

  it("Should return 400 due to missing videoId", async () => {
    let response = await request(app)
      .get(`/api/videos/ /like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });
    expect(response.statusCode).to.be.equal(400);
    expect(response.body.error).to.be.equal("Missing parameters: You must provide a videoId");
  });

  it("should return 500 because video id is invalid", async () => {
    let response = await request(app)
      .get(`/api/videos/${invalidId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });
    expect(response.statusCode).to.be.equal(500);
    expect(response.body.error.name).to.be.equal('CastError'); 
    expect(response.body.message).to.be.equal('Failed to get the number of like');
  });

  it("Should not find a video", async () => {
    let response = await request(app)
      .get(`/api/videos/${notFoundVideoId}/like/`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(404);
    expect(response.body.error).to.be.equal("Video not found");
  });
});


describe("GET /api/videos/:videoId/views/", function () {
  it("Should return the number of view for a specific video", async () => {
    let response_getVideo = await request(app)
      .get(`/api/videos/${validVideoId}/`)
      .set('Authorization', 'Bearer ' + token);

    const views = response_getVideo.body.video.numOfView;

    let response = await request(app)
      .get(`/api/videos/${validVideoId}/views/`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.body.numOfView).to.be.equal(views + 1);
  });

  it("Shoud not find a video", async () => {
    let response = await request(app)
      .get(`/api/videos/${notFoundVideoId}/views/`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(404);
    expect(response.body.error).to.be.equal("Video not found");
  });
});

describe("POST /api/videos/:videoId/like/", function () {
  let newId = "674567f113457244f960dfbc"; // intro proba
  it("Should increase the number of like for a specific video", async () => {
    // Get video likes firstly
    let response = await request(app)
      .get(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });

    const likes = response.body.numOfLike;
    // Then likes two times
    await request(app)
      .post(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .send({ 'isLike': true });

    await request(app)
      .post(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .send({ 'isLike': true });

    // Get likes again
    response = await request(app)
      .get(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': true });

    expect(response.statusCode).to.be.equal(200);
    expect(response.body.numOfLike).to.be.equal(likes + 2);
  });

  it("Should increase the number of dislikes", async () => {
    let response = await request(app)
      .get(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': false });

    const disLikes = response.body.numOfDislike;

    await request(app)
      .post(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .send({ 'isLike': false });

    await request(app)
      .post(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .send({ 'isLike': false });

    // Get dislikes
    response = await request(app)
      .get(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .query({ 'isLike': false });

    expect(response.statusCode).to.be.equal(200);
    expect(response.body.numOfDislike).to.be.equal(disLikes + 2);
  });

  it("Should return 400 due to missing islike in the body", async () => {
    let response = await request(app)
      .post(`/api/videos/${newId}/like/`)
      .set('Authorization', 'Bearer ' + token);
    expect(response.statusCode).to.be.equal(400);
    expect(response.body.error).to.be.equal("Missing parameters: You must provide a videoId and isLike in the body");
  });

  it("Shoud not find a video", async () => {
    let response = await request(app)
      .post(`/api/videos/${notFoundVideoId}/like/`)
      .set('Authorization', 'Bearer ' + token)
      .send({ 'isLike': true });
    expect(response.statusCode).to.be.equal(404);
    expect(response.body.error).to.be.equal("Video not found");
  });
});

