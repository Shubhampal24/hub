import PlayerService from '../services/playerService.js';
import { sendError, sendSuccess } from '../utils/responseHandler.js';
import { isUuid } from '../utils/isUuid.js';

export const getMyProfile = async (req, res, next) => {
    try {
        const profile = await PlayerService.getProfile(req.user.id);
        sendSuccess(res, { profile }, 'Profile retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateMyProfile = async (req, res, next) => {
    try {
        const updatableFields = [
            'realName', 'country', 'primaryGameId', 'inGameRole',
            'rank', 'bio', 'avatarUrl', 'socialLinks', 'isLooking'
        ];

        const updateData = {};
        for (const key of updatableFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        const profile = await PlayerService.updateProfile(req.user.id, updateData);
        sendSuccess(res, { profile }, 'Profile updated successfully');
    } catch (error) {
        next(error);
    }
};

export const getPlayerProfile = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!isUuid(id)) {
            return sendError(res, 'Invalid player id', 400);
        }

        const profile = await PlayerService.getProfile(id);
        sendSuccess(res, { profile }, 'Player profile retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const searchPlayers = async (req, res, next) => {
    try {
        const filters = {
            gameId: req.query.gameId,
            inGameRole: req.query.inGameRole,
            minRank: req.query.minRank,
            limit: parseInt(req.query.limit) || 20,
            offset: parseInt(req.query.offset) || 0
        };

        const players = await PlayerService.searchPlayers(filters);
        const formattedPlayers = players.map(p => ({
            id: p.user_id,
            isPro: p.rank === 'Pro',
            avatar: p.avatar_url,
            username: p.username,
            rating: '4.9',
            game: p.primary_game_id,
            role: p.in_game_role,
            rank: p.rank,
            country: p.country,
            tags: ['Verified']
        }));
        res.json({ players: formattedPlayers });
    } catch (error) {
        next(error);
    }
};
