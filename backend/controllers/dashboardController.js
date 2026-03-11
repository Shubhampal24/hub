import { query } from '../config/database.js';

export const getPlayerDashboard = async (req, res, next) => {
    try {
        const userId = req.user.id;
        // Fetch basic profile
        const { rows: profile } = await query('SELECT username, rank FROM player_profiles WHERE user_id = $1', [userId]);

        // Fetch apps
        const { rows: apps } = await query(`
      SELECT j.role_required as role, o.org_name as team, a.status 
      FROM applications a JOIN jobs j ON a.job_id = j.id JOIN org_profiles o ON j.org_id = o.user_id 
      WHERE a.player_id = $1 LIMIT 5
    `, [userId]);

        // Fetch dynamic recommended jobs
        const { rows: recommendedJobs } = await query(`
        SELECT j.role_required as role, o.org_name as team, j.region as location
        FROM jobs j 
        JOIN org_profiles o ON j.org_id = o.user_id 
        WHERE j.status = 'open'
        ORDER BY j.created_at DESC LIMIT 5
      `);

        // Fetch dynamic recent highlights
        const { rows: highlights } = await query(`
        SELECT p.media_url as image, p.content as title, 0 as views, TO_CHAR(p.created_at, 'Mon DD') as date
        FROM posts p
        WHERE p.media_url IS NOT NULL
        ORDER BY p.created_at DESC LIMIT 3
      `);

        res.json({
            welcomeName: profile[0]?.username || 'Player',
            globalRank: profile[0]?.rank || 'Unranked',
            recommendedJobs: recommendedJobs,
            applicationStatus: apps,
            recentHighlights: highlights
        });
    } catch (error) { next(error); }
};

export const getOrgDashboard = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const { rows: profile } = await query('SELECT org_name FROM org_profiles WHERE user_id = $1', [userId]);

        // Fetch jobs
        const { rows: jobs } = await query('SELECT id, role_required as role, status, (SELECT COUNT(*) FROM applications a WHERE a.job_id = jobs.id) as applicants FROM jobs WHERE org_id = $1', [userId]);

        // Fetch recent applications for this org
        const { rows: apps } = await query(`
            SELECT p.username, j.role_required as role, a.created_at
            FROM applications a
            JOIN jobs j ON a.job_id = j.id
            JOIN player_profiles p ON a.player_id = p.user_id
            WHERE j.org_id = $1
            ORDER BY a.created_at DESC LIMIT 5
        `, [userId]);

        res.json({
            orgName: profile[0]?.org_name || 'Organization',
            activeListings: jobs.length,
            totalApplicants: jobs.reduce((acc, curr) => acc + parseInt(curr.applicants), 0),
            openRoles: jobs.map(j => ({ role: j.role, applicants: j.applicants, status: j.status })),
            recentApplications: apps
        });
    } catch (error) { next(error); }
};

export const getAdminDashboard = async (req, res, next) => {
    try {
        const { rows: users } = await query('SELECT COUNT(*) as total FROM users');
        const { rows: jobs } = await query("SELECT COUNT(*) as total FROM jobs WHERE status = 'open'");
        const { rows: apps } = await query('SELECT COUNT(*) as total FROM applications');

        // Fetch recent dynamic activity (latest users)
        const { rows: activity } = await query(`
            SELECT id, email as description, created_at as time
            FROM users
            ORDER BY created_at DESC LIMIT 5
        `);

        res.json({
            totalUsers: parseInt(users[0].total) || 0,
            activeJobs: parseInt(jobs[0].total) || 0,
            reports: parseInt(apps[0].total) || 0, // Using apps as placeholder for reports
            recentActivity: activity
        });
    } catch (error) { next(error); }
};
