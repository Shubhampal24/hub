import Analytics from '../models/Analytics.js';

class AnalyticsService {
    static async logAction(userId, actionType, targetId) {
        return await Analytics.logAction(userId, actionType, targetId);
    }

    static async getProfileStats(userId) {
        const profileViews = await Analytics.getProfileViews(userId);
        return { profileViews };
    }
}

export default AnalyticsService;
