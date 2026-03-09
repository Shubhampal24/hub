import express from 'express';
import { getFeed, createPost } from '../controllers/feedController.js';

const router = express.Router();

router.get('/', getFeed);
router.post('/posts', createPost);

export default router;
