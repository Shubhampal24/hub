import { sendError } from '../utils/responseHandler.js';

export const requireRoles = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return sendError(res, `Access denied. Required role(s): ${roles.join(', ')}`, 403);
        }
        next();
    };
};
