import express from 'express';
import { listPlayers, getPlayerProfile } from '../controllers/playersController.js';

const router = express.Router();

router.get('/', listPlayers);
router.get('/:id', getPlayerProfile);

export default router;
