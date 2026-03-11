import { query } from '../config/database.js';

class PlayerProfile {
    static async findByUserId(userId) {
        const text = `
      SELECT p.*, u.email
      FROM player_profiles p
      JOIN users u ON u.id = p.user_id
      WHERE p.user_id = $1;
    `;
        const { rows } = await query(text, [userId]);
        return rows[0];
    }

    static async update(userId, data) {
        const { realName, country, primaryGameId, inGameRole, rank, bio, avatarUrl, socialLinks, isLooking } = data;
        const text = `
      UPDATE player_profiles
      SET 
        real_name = COALESCE($1, real_name),
        country = COALESCE($2, country),
        primary_game_id = COALESCE($3, primary_game_id),
        in_game_role = COALESCE($4, in_game_role),
        rank = COALESCE($5, rank),
        bio = COALESCE($6, bio),
        avatar_url = COALESCE($7, avatar_url),
        social_links = COALESCE($8, social_links),
        is_looking = COALESCE($9, is_looking),
        updated_at = NOW()
      WHERE user_id = $10
      RETURNING *;
    `;
        const values = [
            realName, country, primaryGameId, inGameRole, rank, bio, avatarUrl, socialLinks, isLooking, userId
        ];
        const { rows } = await query(text, values);
        return rows[0];
    }

    static async search(filters) {
        let text = `SELECT * FROM player_profiles WHERE 1=1 `;
        const values = [];
        let idx = 1;

        if (filters.gameId) {
            text += `AND primary_game_id = $${idx++} `;
            values.push(filters.gameId);
        }
        if (filters.inGameRole) {
            text += `AND in_game_role ILIKE $${idx++} `;
            values.push(`%${filters.inGameRole}%`);
        }
        if (filters.minRank) {
            // Assuming rank matching is done application side or simple string matching
            // For robust rank matching we'd need a rank hierarchy
            text += `AND rank ILIKE $${idx++} `;
            values.push(`%${filters.minRank}%`);
        }

        // pagination
        const limit = filters.limit || 20;
        const offset = filters.offset || 0;
        text += `ORDER BY updated_at DESC LIMIT $${idx++} OFFSET $${idx++}`;
        values.push(limit, offset);

        const { rows } = await query(text, values);
        return rows;
    }
}

export default PlayerProfile;
