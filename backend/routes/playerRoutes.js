import express from 'express';
import { getMyProfile, updateMyProfile, getPlayerProfile, searchPlayers } from '../controllers/playerController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Public / Semi-public routes
router.get('/', searchPlayers);
router.get('/search', searchPlayers);
router.get('/:id', getPlayerProfile);

// Protected player routes
router.use(requireAuth);
router.use(requireRoles(['player', 'admin']));

router.get('/me/profile', getMyProfile);
router.put('/me/profile', updateMyProfile);

export default router;
