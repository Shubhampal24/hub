import express from 'express';
import { getNetwork } from '../controllers/networkController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(requireAuth);
router.get('/', getNetwork);

export default router;
