import express from 'express';
import { getConversations, getMessages, sendMessage } from '../controllers/messageController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);

router.get('/chats', getConversations);
router.get('/chats/:conversationId/messages', getMessages);
router.post('/chats/:conversationId/messages', sendMessage);

export default router;
