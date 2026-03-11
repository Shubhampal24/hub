import { query } from '../config/database.js';

class Notification {
    static async create(userId, type, content) {
        const text = `
      INSERT INTO notifications (user_id, type, content)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
        const { rows } = await query(text, [userId, type, content]);
        return rows[0];
    }

    static async getByUser(userId) {
        const text = `
      SELECT * FROM notifications
      WHERE user_id = $1
      ORDER BY created_at DESC;
    `;
        const { rows } = await query(text, [userId]);
        return rows;
    }

    static async markAsRead(notificationId, userId) {
        const text = `
      UPDATE notifications
      SET is_read = TRUE
      WHERE id = $1 AND user_id = $2
      RETURNING *;
    `;
        const { rows } = await query(text, [notificationId, userId]);
        return rows[0];
    }
}

export default Notification;
