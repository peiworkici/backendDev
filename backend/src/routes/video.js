import express from "express"
import videoCtrl from "../controllers/video.js"

const router = express.Router()

//router.post("/api/videos/", videoCtrl.addVideo)
router.get("/api/videos/", videoCtrl.getAllVideo)
router.get("/api/videos/:videoId/", videoCtrl.getVideo)

export default router