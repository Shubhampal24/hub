import NotificationService from '../services/notificationService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const getNotifications = async (req, res, next) => {
    try {
        const notifications = await NotificationService.getUserNotifications(req.user.id);
        sendSuccess(res, { notifications }, 'Notifications retrieved');
    } catch (error) {
        next(error);
    }
};

export const markAsRead = async (req, res, next) => {
    try {
        const { id } = req.params;
        const notification = await NotificationService.markNotificationRead(id, req.user.id);
        sendSuccess(res, { notification }, 'Notification marked as read');
    } catch (error) {
        next(error);
    }
};
