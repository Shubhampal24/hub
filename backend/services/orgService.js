import OrgProfile from '../models/OrgProfile.js';

class OrgService {
    static async getProfile(userId) {
        const profile = await OrgProfile.findByUserId(userId);
        if (!profile) {
            throw { statusCode: 404, message: 'Organization profile not found' };
        }
        return profile;
    }

    static async updateProfile(userId, data) {
        const updated = await OrgProfile.update(userId, data);
        if (!updated) {
            throw { statusCode: 404, message: 'Organization profile not found' };
        }
        return updated;
    }

    static async getOrganizations(limit, offset) {
        return await OrgProfile.getAll(limit, offset);
    }
}

export default OrgService;
