import express from 'express';
import { listJobs, createJob } from '../controllers/jobsController.js';

const router = express.Router();

router.get('/', listJobs);
router.post('/', createJob);

export default router;
