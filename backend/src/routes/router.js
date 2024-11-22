import express from "express"
import userRouter from './user.js'
import videoRouter from './video.js'
<<<<<<< HEAD
const router = express.Router()
router.use(userRouter)
router.use(videoRouter)
=======
import commentRouter from './comment.js'
import tagRouter from './tag.js'
import historyRouter from './history.js'

const router = express.Router()
router.use(userRouter)
router.use(videoRouter)
router.use(commentRouter)
router.use(tagRouter)
router.use(historyRouter)
>>>>>>> refs/remotes/origin/server1

export default router;