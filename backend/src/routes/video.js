import express from "express"
import videoCtrl from "../controllers/video.js"

const router = express.Router()

router.post("/api/videos/", videoCtrl.addVideo)
router.get("/api/videos/", videoCtrl.getVideos)
router.get("/api/videos/:videoId/", videoCtrl.getVideo)
router.get("/api/videos/:tag/", videoCtrl.getTag)
router.get("/api/users/:userId/likes/videos/", videoCtrl.getLikedVideo)
router.get("api/videos/:videoId/like/", videoCtrl.getLike)
router.get("api/videos/:videoId/views", videoCtrl.getViews)
router.post("api/video/:videoId/like/", videoCtrl.addLike)



//router.get("/api/videos/", videoCtrl.getAllVideo)

export default router