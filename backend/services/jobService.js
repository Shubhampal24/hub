import Job from '../models/Job.js';

class JobService {
    static async createJob(orgId, data) {
        return await Job.create(orgId, data);
    }

    static async updateJob(id, orgId, data) {
        const updated = await Job.update(id, orgId, data);
        if (!updated) {
            throw { statusCode: 404, message: 'Job not found or you do not have permission to update it' };
        }
        return updated;
    }

    static async getJob(id) {
        const job = await Job.findById(id);
        if (!job) {
            throw { statusCode: 404, message: 'Job not found' };
        }
        return job;
    }

    static async searchJobs(filters) {
        return await Job.search(filters);
    }
}

export default JobService;
