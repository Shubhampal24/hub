import Message from '../models/Message.js';

class MessageService {
    static async getUserConversations(userId) {
        return await Message.getConversations(userId);
    }

    static async getMessages(conversationId) {
        return await Message.getMessages(conversationId);
    }

    static async sendMessage(senderId, receiverId, content) {
        const conversation = await Message.getOrCreateConversation(senderId, receiverId);
        return await Message.createMessage(conversation.id, senderId, content);
    }
}

export default MessageService;
