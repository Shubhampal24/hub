import { query } from '../config/database.js';

class OrgProfile {
    static async findByUserId(userId) {
        const text = `
      SELECT o.*, u.email
      FROM org_profiles o
      JOIN users u ON u.id = o.user_id
      WHERE o.user_id = $1;
    `;
        const { rows } = await query(text, [userId]);
        return rows[0];
    }

    static async update(userId, data) {
        const { orgName, country, website, description, logoUrl } = data;
        const text = `
      UPDATE org_profiles
      SET 
        org_name = COALESCE($1, org_name),
        country = COALESCE($2, country),
        website = COALESCE($3, website),
        description = COALESCE($4, description),
        logo_url = COALESCE($5, logo_url),
        updated_at = NOW()
      WHERE user_id = $6
      RETURNING *;
    `;
        const values = [orgName, country, website, description, logoUrl, userId];
        const { rows } = await query(text, values);
        return rows[0];
    }

    static async getAll(limit = 20, offset = 0) {
        const text = `SELECT * FROM org_profiles ORDER BY updated_at DESC LIMIT $1 OFFSET $2;`;
        const { rows } = await query(text, [limit, offset]);
        return rows;
    }
}

export default OrgProfile;
