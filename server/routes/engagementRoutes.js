import express from 'express';
import { getNotifications, getNetwork } from '../controllers/engagementController.js';

const router = express.Router();

router.get('/notifications', getNotifications);
router.get('/network', getNetwork);

export default router;
