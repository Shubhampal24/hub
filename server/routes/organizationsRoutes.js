import express from 'express';
import { getOrganizationProfile } from '../controllers/organizationsController.js';

const router = express.Router();

router.get('/:id', getOrganizationProfile);

export default router;
