import express from 'express';
import { listChats, getMessages, sendMessage } from '../controllers/messagingController.js';

const router = express.Router();

router.get('/chats', listChats);
router.get('/chats/:chatId/messages', getMessages);
router.post('/chats/:chatId/messages', sendMessage);

export default router;
