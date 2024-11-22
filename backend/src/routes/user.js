import express from 'express';
import userCtrl from '../controllers/user.js';
const router = express.Router();

router.post('/register/', userCtrl.signup);
router.post('/login/', userCtrl.login);
router.get('/api/users/', userCtrl.getUser);
router.delete('/api/users/',userCtrl.deleteUser);
router.put('/api/users/', userCtrl.updateUser);
router.get('/api/users/all/', userCtrl.getAllUsers);
export default router;