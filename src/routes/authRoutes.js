import express from 'express';
import { showLogin, handleLogin, handleLogout } from '../controllers/authController.js';

const router = express.Router();

router.get('/login', showLogin);
router.post('/login', handleLogin);
router.get('/logout', handleLogout);

export default router;