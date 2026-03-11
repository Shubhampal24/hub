import ApplicationService from '../services/applicationService.js';
import { sendSuccess } from '../utils/responseHandler.js';

// For players
export const applyForJob = async (req, res, next) => {
    try {
        const application = await ApplicationService.applyForJob(req.user.id, req.body);
        sendSuccess(res, { application }, 'Application submitted successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const getMyApplications = async (req, res, next) => {
    try {
        const applications = await ApplicationService.getPlayerApplications(req.user.id);
        sendSuccess(res, { applications }, 'Applications retrieved successfully');
    } catch (error) {
        next(error);
    }
};

// For orgs
export const getJobApplicants = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const applicants = await ApplicationService.getJobApplicants(req.user.id, jobId);
        sendSuccess(res, { applicants }, 'Applicants retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const updateApplicationStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        const application = await ApplicationService.updateApplicationStatus(id, req.user.id, status);
        sendSuccess(res, { application }, 'Application status updated');
    } catch (error) {
        next(error);
    }
};
