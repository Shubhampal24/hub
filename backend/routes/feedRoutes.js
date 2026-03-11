import express from 'express';
import { createPost, getFeed, likePost } from '../controllers/feedController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Public routes for feed reading
router.get('/', getFeed);

// Protected routes
router.use(requireAuth);

router.post('/', upload.single('media'), createPost);
router.post('/:id/like', likePost);

export default router;
