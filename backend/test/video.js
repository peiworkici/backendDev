import sinon from "sinon"
import videoCtrl from '../src/controllers/video.js'
import Video from "../src/models/video.js"
import {expect} from 'chai';

describe("Testing Videos", function(){
    let req, res, sandbox;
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
    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {};
        res = {
            json: sandbox.spy(),
            status: sandbox.stub().returnsThis()
        };
      sandbox.stub(Video, 'find').resolves(mockedVideos);
    });

    it("Test getAllVideos", async function(){
        

        await videoCtrl.getallVideos(req, res);

        const responseContent = res.json.firstCall.args[0]; 
        expect(responseContent.videos).to.have.lengthOf(8); 
        expect(responseContent.videos[0].name).to.equal("Jujutsu Kaisen"); 
    });

    it("Test deleteVideo")
});
