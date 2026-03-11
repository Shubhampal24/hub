import MessageService from '../services/messageService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const getConversations = async (req, res, next) => {
    try {
        const conversations = await MessageService.getUserConversations(req.user.id);
        const chats = conversations.map(c => ({
            id: c.id,
            avatar: c.other_user_avatar,
            name: c.other_user_name || c.other_user_email,
            lastMsg: c.last_message || 'New conversation'
        }));
        res.json({ chats });
    } catch (error) {
        next(error);
    }
};

export const getMessages = async (req, res, next) => {
    try {
        const { conversationId } = req.params;
        const msgs = await MessageService.getMessages(conversationId);
        const formatted = msgs.map(m => ({
            id: m.id,
            text: m.content,
            sender: m.sender_id === req.user.id ? 'me' : 'them',
            time: m.created_at
        }));
        res.json({ messages: formatted });
    } catch (error) {
        next(error);
    }
};

export const sendMessage = async (req, res, next) => {
    try {
        const { receiverId, text } = req.body;
        // If receiverId isn't passed, we'd need a different way, but frontend sends {text: message} and doesn't explicitly send receiverId!
        // Wait, how does it know who to send to? It posts to `/api/messaging/chats/${selectedChat}/messages`.
        // So we just save it into the existing `conversationId`!
        const { conversationId } = req.params;
        const message = await MessageService.createMessage(conversationId, req.user.id, text);
        res.json({ message });
    } catch (error) {
        next(error);
    }
};
