import express from 'express';
import historyCtrl from '../controllers/history.js';
const router = express.Router();

router.get('/api/users/history/', historyCtrl.getHistory);

export default router;