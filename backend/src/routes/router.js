import express from 'express';
import userRouter from './user.js';
import videoRouter from './video.js';
import commentRouter from './comment.js';
import tagRouter from './tag.js';
import historyRouter from './history.js';

const router = express.Router();
router.use(userRouter);
router.use(videoRouter);
router.use(commentRouter);
router.use(tagRouter);
router.use(historyRouter);

export default router;