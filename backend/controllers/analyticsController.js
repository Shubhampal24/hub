import AnalyticsService from '../services/analyticsService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const logAction = async (req, res, next) => {
    try {
        const { actionType, targetId } = req.body;
        const analytics = await AnalyticsService.logAction(req.user.id, actionType, targetId);
        sendSuccess(res, { analytics }, 'Action logged');
    } catch (error) {
        next(error);
    }
};

export const getStats = async (req, res, next) => {
    try {
        // Basic stats request
        const stats = await AnalyticsService.getProfileStats(req.user.id);
        sendSuccess(res, { stats }, 'Stats retrieved');
    } catch (error) {
        next(error);
    }
};
