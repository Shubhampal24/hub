import Application from '../models/Application.js';

class ApplicationService {
    static async applyForJob(playerId, data) {
        try {
            return await Application.create(playerId, data.jobId, data.coverLetter);
        } catch (error) {
            if (error.code === '23505') { // unique violation
                throw { statusCode: 400, message: 'You have already applied for this job' };
            }
            throw error;
        }
    }

    static async getPlayerApplications(playerId) {
        return await Application.findByPlayer(playerId);
    }

    static async getJobApplicants(orgId, jobId) {
        return await Application.findByOrgJob(orgId, jobId);
    }

    static async updateApplicationStatus(applicationId, orgId, status) {
        const updated = await Application.updateStatus(applicationId, orgId, status);
        if (!updated) {
            throw { statusCode: 404, message: 'Application not found or unauthorized' };
        }
        return updated;
    }
}

export default ApplicationService;
