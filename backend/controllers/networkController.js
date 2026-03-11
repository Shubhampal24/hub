import { query } from '../config/database.js';

export const getNetwork = async (req, res, next) => {
    try {
        const userId = req.user.id;

        // In a real application, you'd fetch real follower requests based on the connections/follower table.
        // For now we will fetch random active players to suggest.
        const { rows: suggestions } = await query(`
            SELECT p.user_id as id, p.avatar_url as avatar, p.username as name, p.in_game_role as role
            FROM player_profiles p
            WHERE p.user_id != $1
            ORDER BY RANDOM() LIMIT 6
        `, [userId]);

        res.json({
            pendingRequests: [],
            suggestedPeople: suggestions
        });
    } catch (error) {
        next(error);
    }
};
