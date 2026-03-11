import { query } from '../config/database.js';

class Analytics {
    static async logAction(userId, actionType, targetId) {
        const text = `
      INSERT INTO analytics (user_id, action_type, target_id)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
        const { rows } = await query(text, [userId, actionType, targetId]);
        return rows[0];
    }

    static async getProfileViews(targetUserId) {
        const text = `
      SELECT COUNT(*) as views
      FROM analytics
      WHERE action_type = 'profile_view' AND target_id = $1;
    `;
        const { rows } = await query(text, [targetUserId]);
        return parseInt(rows[0].views, 10);
    }
}

export default Analytics;
