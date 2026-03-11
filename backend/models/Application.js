import { query } from '../config/database.js';

class Application {
    static async create(playerId, jobId, coverLetter) {
        const text = `
      INSERT INTO applications (player_id, job_id, cover_letter)
      VALUES ($1, $2, $3)
      RETURNING *;
    `;
        const { rows } = await query(text, [playerId, jobId, coverLetter]);
        return rows[0];
    }

    static async findByPlayer(playerId) {
        const text = `
      SELECT a.*, j.title, j.org_id, o.org_name 
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN org_profiles o ON j.org_id = o.user_id
      WHERE a.player_id = $1
      ORDER BY a.created_at DESC;
    `;
        const { rows } = await query(text, [playerId]);
        return rows;
    }

    static async findByOrgJob(orgId, jobId) {
        const text = `
      SELECT a.*, p.username, p.rank, p.in_game_role, u.email
      FROM applications a
      JOIN jobs j ON a.job_id = j.id
      JOIN player_profiles p ON a.player_id = p.user_id
      JOIN users u ON p.user_id = u.id
      WHERE j.org_id = $1 AND a.job_id = $2
      ORDER BY a.created_at DESC;
    `;
        const { rows } = await query(text, [orgId, jobId]);
        return rows;
    }

    static async updateStatus(applicationId, orgId, status) {
        const text = `
      UPDATE applications a
      SET status = $1
      FROM jobs j
      WHERE a.job_id = j.id AND a.id = $2 AND j.org_id = $3
      RETURNING a.*;
    `;
        const { rows } = await query(text, [status, applicationId, orgId]);
        return rows[0];
    }
}

export default Application;
