import express from 'express';
import userCtrl from '../controllers/user.js';
const router = express.Router();

router.post('/register/', userCtrl.signup);
router.post('/login/', userCtrl.login);
//router.get('/api/users/:email', userCtrl.getUser);
export default router;