import express from 'express';
import { applyForJob, getMyApplications, getJobApplicants, updateApplicationStatus } from '../controllers/applicationController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.use(requireAuth);

// Player routes
router.post('/apply', requireRoles(['player', 'admin']), applyForJob);
router.get('/me', requireRoles(['player', 'admin']), getMyApplications);

// Org routes 
router.get('/job/:jobId', requireRoles(['org', 'admin']), getJobApplicants);
router.patch('/:id/status', requireRoles(['org', 'admin']), updateApplicationStatus);

export default router;
