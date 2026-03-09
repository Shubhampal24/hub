import express from 'express';
import { getPlayerDashboard, getOrganizationDashboard, getAdminDashboard } from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/player', getPlayerDashboard);
router.get('/organization', getOrganizationDashboard);
router.get('/admin', getAdminDashboard);

export default router;
