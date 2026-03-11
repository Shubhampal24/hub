import OrgService from '../services/orgService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const getMyOrgProfile = async (req, res, next) => {
    try {
        const profile = await OrgService.getProfile(req.user.id);
        sendSuccess(res, { profile }, 'Organization profile retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateMyOrgProfile = async (req, res, next) => {
    try {
        const updatableFields = ['orgName', 'country', 'website', 'description', 'logoUrl'];

        const updateData = {};
        for (const key of updatableFields) {
            if (req.body[key] !== undefined) {
                updateData[key] = req.body[key];
            }
        }

        const profile = await OrgService.updateProfile(req.user.id, updateData);
        sendSuccess(res, { profile }, 'Organization profile updated successfully');
    } catch (error) {
        next(error);
    }
};

export const getOrgProfile = async (req, res, next) => {
    try {
        const { id } = req.params;
        const profile = await OrgService.getProfile(id);
        sendSuccess(res, { profile }, 'Organization profile retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const getAllOrgs = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const offset = parseInt(req.query.offset) || 0;
        const organizations = await OrgService.getOrganizations(limit, offset);
        sendSuccess(res, { organizations }, 'Organizations retrieved successfully');
    } catch (error) {
        next(error);
    }
};
