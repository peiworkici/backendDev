import express from "express"
import userRouter from './user.js'
import videoRouter from './video.js'

const router = express.Router()
router.use(userRouter)
router.use(videoRouter)

export default router;