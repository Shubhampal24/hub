import express from 'express';
import { createJob, updateJob, getJob, searchJobs } from '../controllers/jobController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', searchJobs);
router.get('/search', searchJobs);
router.get('/:id', getJob);

router.use(requireAuth);
router.use(requireRoles(['org', 'admin']));

router.post('/', createJob);
router.put('/:id', updateJob);

export default router;
