import Notification from '../models/Notification.js';

class NotificationService {
    static async createNotification(userId, type, content) {
        return await Notification.create(userId, type, content);
    }

    static async getUserNotifications(userId) {
        return await Notification.getByUser(userId);
    }

    static async markNotificationRead(notificationId, userId) {
        return await Notification.markAsRead(notificationId, userId);
    }
}

export default NotificationService;
