import JobService from '../services/jobService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const createJob = async (req, res, next) => {
    try {
        const jobData = {
            gameId: req.body.gameId,
            title: req.body.title,
            roleRequired: req.body.roleRequired,
            rankRequired: req.body.rankRequired,
            region: req.body.region,
            salaryUsd: req.body.salaryUsd,
            description: req.body.description
        };
        const job = await JobService.createJob(req.user.id, jobData);
        sendSuccess(res, { job }, 'Job created successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const updateJob = async (req, res, next) => {
    try {
        const { id } = req.params;
        const job = await JobService.updateJob(id, req.user.id, req.body);
        sendSuccess(res, { job }, 'Job updated successfully');
    } catch (error) {
        next(error);
    }
};

export const getJob = async (req, res, next) => {
    try {
        const { id } = req.params;
        const job = await JobService.getJob(id);
        sendSuccess(res, { job }, 'Job retrieved successfully');
    } catch (error) {
        next(error);
    }
};

export const searchJobs = async (req, res, next) => {
    try {
        const filters = {
            gameId: req.query.gameId,
            roleRequired: req.query.roleRequired,
            orgId: req.query.orgId,
            limit: parseInt(req.query.limit) || 20,
            offset: parseInt(req.query.offset) || 0
        };
        const jobs = await JobService.searchJobs(filters);
        const formattedJobs = jobs.map(j => ({
            id: j.id,
            orgLogo: j.logo_url,
            orgName: j.org_name,
            postedAt: j.created_at,
            type: 'Full Time',
            title: j.title,
            game: j.game_id,
            role: j.role_required,
            rank: j.rank_required,
            location: j.region,
            salary: j.salary_usd ? `$${j.salary_usd}` : 'Negotiable'
        }));
        res.json({ jobs: formattedJobs });
    } catch (error) {
        next(error);
    }
};
