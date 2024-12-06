import express from 'express';
import tagCtrl from '../controllers/tag.js';
const router = express.Router();

router.get('/api/tags/', tagCtrl.getTags);
router.get('/api/tags/:tagId/', tagCtrl.getTag);
router.get('/api/videos/:videoId/tags/', tagCtrl.getVideoTags);

export default router;