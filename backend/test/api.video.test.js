//import sinon from "sinon"
import videoCtrl from '../src/controllers/video.js'
import Video from "../src/models/video.js"
import History from "../src/models/history.js";
import {expect} from 'chai';

describe("Testing Videos", function(){
    let req, res, sandbox,responseContent;
    const mockedVideos = [
      {
          "id": "673fc4c839997f9f01cfacb1",
          "name": "Jujutsu Kaisen",
          "numOfView": 500
      },
      {
          "id": "674567f113457244f960dfbc",
          "name": "Intro proba",
          "numOfView": 450
      },
      {
          "id": "6745683a13457244f960dfbd",
          "name": "Esperance conditionnelle",
          "numOfView": 5000
      },
      {
          "id": "674568a713457244f960dfbe",
          "name": "Pointeurs",
          "numOfView": 5476
      },
      {
          "id": "6745690613457244f960dfbf",
          "name": "Interface Java",
          "numOfView": 2037
      },
      {
          "id": "674569f113457244f960dfc0",
          "name": "Referentiel non galiléen",
          "numOfView": 3522
      },
      {
          "id": "67456bf213457244f960dfc2",
          "name": "Attack on Titan",
          "numOfView": 36542
      },
      {
          "id": "67456c5413457244f960dfc3",
          "name": "Naruto Shippuden",
          "numOfView": 395425
      }
  ];

    const mockedHistory = [
      {
        "_id": "6740471e0257d4eada9b081b",
        "userId": "673f06d7b9fb49c1db025a62",
        "videoId": "673fc4c839997f9f01cfacb1",
        "watchedAt": 1732265758299,
        "__v": 0
      },
      {
        "_id": "6740475cf1fa304bd8d0febe",
        "userId": "673f06d7b9fb49c1db025a62",
        "videoId": "673fc5207d17fc02989fb444",
        "watchedAt": 1732265820435,
        "__v": 0
      },
      {
        "_id": "6740715a49d8a1ca13d81c42",
        "userId": "673f06d7b9fb49c1db025a62",
        "videoId": "673fc5207d17fc02989fb444",
        "watchedAt": 1732276570492,
        "__v": 0
      }
    ]
     
    
    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {};
        res = {
            json: sandbox.spy(),
            status: sandbox.stub().returnsThis()
        };
      sandbox.stub(Video, 'find').resolves(mockedVideos);
      sandbox.stub(Video, 'findById').resolves(mockedVideos);
      sandbox.stub(Video, 'deleteOne').resolves(mockedVideos);
      sandbox.stub(Video, 'updateOne').resolves(mockedVideos);
      //sandbox.stub(History, 'save').resolves(mockedHistory);
    });

    afterEach(() =>{
      sandbox.restore();
    } )

    it("Test getAllVideos", async function(){
        

        await videoCtrl.getallVideos(req, res);

        responseContent = res.json.firstCall.args[0]; 
        expect(responseContent.videos).to.have.lengthOf(8); 
        expect(responseContent.videos[0].name).to.equal("Jujutsu Kaisen"); 
    });

    it("Test deleteVideo", async function(){
      req = {
        params : {
          videoId : "673fc4c839997f9f01cfacb1" 
        }
      }
      await videoCtrl.deleteVideo(req,res);
      responseContent = res.json.firstCall.args[0];
      expect(responseContent.message).to.be.equal("Video deleted successfully")
      
      req = {
        params : ""
      }
      await videoCtrl.deleteVideo(req,res);
      responseContent = res.json.secondCall.args[0];
      expect(responseContent.error).to.be.equal("Missing parameters: You must provide a videoId")
    })

    it("Test getVideo", async function(){
      req = {
        params : ""
      }
      await videoCtrl.getVideo(req,res);
      responseContent = res.json.firstCall.args[0];
      expect(responseContent.error).to.be.equal("Missing parameters: You must provide a videoId")

      //Manage History
      //req = {
      //  params : {
      //    videoId : "673fc4c839997f9f01cfacb1" 
      //  },
      //  auth :{
      //    userId : "something"
      //  }
//
      //}
//
      //await videoCtrl.getVideo(req, res);
      //responseContent = res.json.secondCall.args[0];
      //console.log(responseContent)
      //expect(responseContent.json).to.be.equal({
      //  "id": "673fc4c839997f9f01cfacb1",
      //  "name": "Jujutsu Kaisen",
      //  "numOfView": 500
      //})
    } )

    it("Test get views",async function(){
     // req = {
     //   params : ""
     // }
//
     // await videoCtrl.getViews(req,res);
     // responseContent = res.json.firstCall.args[0];
     // expect(responseContent.error).to.be.equal("Missing parameters: You must provide a videoId")
     // 
     // req = {
     //   params : {
     //     videoId : "673fc4c839997f9f01cfacb1" 
     //   }
     // }
//
     // await videoCtrl.getViews(req,res);
     // responseContent = res.json.secondCall.args[0];
     // expect(responseContent.numOfView).to.be.equal(500)

  
    })
});
