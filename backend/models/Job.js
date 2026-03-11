import { query } from '../config/database.js';

class Job {
    static async create(orgId, data) {
        const { gameId, title, roleRequired, rankRequired, region, salaryUsd, description } = data;
        const text = `
      INSERT INTO jobs (org_id, game_id, title, role_required, rank_required, region, salary_usd, description)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
        const values = [orgId, gameId, title, roleRequired, rankRequired, region, salaryUsd, description];
        const { rows } = await query(text, values);
        return rows[0];
    }

    static async findById(id) {
        const text = `SELECT * FROM jobs WHERE id = $1;`;
        const { rows } = await query(text, [id]);
        return rows[0];
    }

    static async update(id, orgId, data) {
        const { title, roleRequired, rankRequired, region, salaryUsd, description, status } = data;
        const text = `
      UPDATE jobs
      SET 
        title = COALESCE($1, title),
        role_required = COALESCE($2, role_required),
        rank_required = COALESCE($3, rank_required),
        region = COALESCE($4, region),
        salary_usd = COALESCE($5, salary_usd),
        description = COALESCE($6, description),
        status = COALESCE($7, status)
      WHERE id = $8 AND org_id = $9
      RETURNING *;
    `;
        const values = [title, roleRequired, rankRequired, region, salaryUsd, description, status, id, orgId];
        const { rows } = await query(text, values);
        return rows[0];
    }

    static async search(filters) {
        let text = `SELECT j.*, o.org_name, o.logo_url FROM jobs j JOIN org_profiles o ON j.org_id = o.user_id WHERE j.status = 'open' `;
        const values = [];
        let idx = 1;

        if (filters.gameId) {
            text += `AND j.game_id = $${idx++} `;
            values.push(filters.gameId);
        }
        if (filters.roleRequired) {
            text += `AND j.role_required ILIKE $${idx++} `;
            values.push(`%${filters.roleRequired}%`);
        }
        if (filters.orgId) {
            text += `AND j.org_id = $${idx++} `;
            values.push(filters.orgId);
        }

        const limit = filters.limit || 20;
        const offset = filters.offset || 0;
        text += `ORDER BY j.created_at DESC LIMIT $${idx++} OFFSET $${idx++}`;
        values.push(limit, offset);

        const { rows } = await query(text, values);
        return rows;
    }
}

export default Job;
