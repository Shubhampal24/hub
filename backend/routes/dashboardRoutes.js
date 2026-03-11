import express from 'express';
import { getPlayerDashboard, getOrgDashboard, getAdminDashboard } from '../controllers/dashboardController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);

router.get('/player', getPlayerDashboard);
router.get('/organization', getOrgDashboard);
router.get('/admin', getAdminDashboard);

export default router;
