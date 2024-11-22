import express from 'express';
import tagCtrl from '../controllers/tag.js';
const router = express.Router();

router.get('/api/tags/', tagCtrl.getTags);
//router.get('/api/videos/:videoId/tags/', tagCtrl.getVideoTags);

export default router;