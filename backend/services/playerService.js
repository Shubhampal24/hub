import PlayerProfile from '../models/PlayerProfile.js';

class PlayerService {
    static async getProfile(userId) {
        const profile = await PlayerProfile.findByUserId(userId);
        if (!profile) {
            throw { statusCode: 404, message: 'Player profile not found' };
        }
        return profile;
    }

    static async updateProfile(userId, data) {
        const updated = await PlayerProfile.update(userId, data);
        if (!updated) {
            throw { statusCode: 404, message: 'Player profile not found' };
        }
        return updated;
    }

    static async searchPlayers(filters) {
        return await PlayerProfile.search(filters);
    }
}

export default PlayerService;
