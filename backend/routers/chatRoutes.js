import express from 'express';
import { authMiddleware } from '../middlewares/auth.js';
import { getChats, createNewChat, deleteChat, sendMessage } from '../controllers/chatController.js';

const router = express.Router();

// All routes are protected
router.get('/list', authMiddleware, getChats);
router.post('/new', authMiddleware, createNewChat);
router.delete('/:chatId', authMiddleware, deleteChat);
router.post('/message', authMiddleware, sendMessage);

export default router;
