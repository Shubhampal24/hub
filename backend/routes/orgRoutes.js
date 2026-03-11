import express from 'express';
import { getMyOrgProfile, updateMyOrgProfile, getOrgProfile, getAllOrgs } from '../controllers/orgController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getAllOrgs);
router.get('/:id', getOrgProfile);

// Protected org routes
router.use(requireAuth);
router.use(requireRoles(['org', 'admin']));

router.get('/me/profile', getMyOrgProfile);
router.put('/me/profile', updateMyOrgProfile);

export default router;
