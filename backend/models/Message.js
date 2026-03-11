import { query } from '../config/database.js';

class Message {
    static async getOrCreateConversation(user1, user2) {
        // Sort to ensure consistency
        const participant1 = user1 < user2 ? user1 : user2;
        const participant2 = user1 < user2 ? user2 : user1;

        let text = `
      SELECT * FROM conversations
      WHERE participant1_id = $1 AND participant2_id = $2;
    `;
        let { rows } = await query(text, [participant1, participant2]);

        if (rows.length === 0) {
            text = `
        INSERT INTO conversations (participant1_id, participant2_id)
        VALUES ($1, $2)
        RETURNING *;
      `;
            const result = await query(text, [participant1, participant2]);
            rows = result.rows;
        }

        return rows[0];
    }

    static async getConversations(userId) {
        const text = `
      SELECT c.*, 
        u.email as other_user_email,
        COALESCE(pp.username, op.org_name) as other_user_name,
        COALESCE(pp.avatar_url, op.logo_url) as other_user_avatar,
        (SELECT content FROM messages m WHERE m.conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message,
        (SELECT created_at FROM messages m WHERE m.conversation_id = c.id ORDER BY created_at DESC LIMIT 1) as last_message_time
      FROM conversations c
      JOIN users u ON u.id = CASE WHEN c.participant1_id = $1 THEN c.participant2_id ELSE c.participant1_id END
      LEFT JOIN player_profiles pp ON u.id = pp.user_id
      LEFT JOIN org_profiles op ON u.id = op.user_id
      WHERE c.participant1_id = $1 OR c.participant2_id = $1
      ORDER BY last_message_time DESC NULLS LAST;
    `;
        const { rows } = await query(text, [userId]);
        return rows;
    }

    static async getMessages(conversationId) {
        const text = `
      SELECT * FROM messages
      WHERE conversation_id = $1
      ORDER BY created_at ASC;
    `;
        const { rows } = await query(text, [conversationId]);
        return rows;
    }

    static async createMessage(conversationId, senderId, content) {
        const text = `
      INSERT INTO messages (conversation_id, sender_id, content)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
        const { rows } = await query(text, [conversationId, senderId, content]);
        return rows[0];
    }
}

export default Message;
