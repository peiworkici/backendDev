import express from 'express';
import commentCtrl from '../controllers/comment.js';
const router = express.Router();

router.post('/api/videos/:videoId/comments/', commentCtrl.createComment);
// je crois que c'est mieux de mofier cette route pour qu'elle soit comme ça et dans le body de la requête on mettra le videoId
//router.post('/api/comments/', commentCtrl.createComment);
router.get('/api/videos/:videoId/comments/', commentCtrl.getComments);
router.get('/api/comments/:commentId/', commentCtrl.getComment);
router.delete('/api/comments/:commentId/', commentCtrl.deleteComment);

export default router;