import express from 'express';
import { logAction, getStats } from '../controllers/analyticsController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);

router.post('/log', logAction);
router.get('/stats', getStats);

export default router;
