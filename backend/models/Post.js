import { query } from '../config/database.js';

class Post {
    static async create(userId, content, mediaUrl) {
        const text = `
      INSERT INTO posts (user_id, content, media_url)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
        const { rows } = await query(text, [userId, content, mediaUrl]);
        return rows[0];
    }

    static async getFeed(limit, offset) {
        const text = `
      SELECT p.*, 
        u.email, 
        COALESCE(pp.username, op.org_name) as author_name,
        COALESCE(pp.avatar_url, op.logo_url) as author_avatar
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN player_profiles pp ON u.id = pp.user_id
      LEFT JOIN org_profiles op ON u.id = op.user_id
      ORDER BY p.created_at DESC
      LIMIT $1 OFFSET $2;
    `;
        const { rows } = await query(text, [limit, offset]);
        return rows;
    }

    static async like(postId) {
        // Basic counter increment for simplicity
        // A robust system would track which user liked which post
        const text = `
      UPDATE posts 
      SET likes_count = likes_count + 1
      WHERE id = $1
      RETURNING *;
    `;
        const { rows } = await query(text, [postId]);
        return rows[0];
    }
}

export default Post;
