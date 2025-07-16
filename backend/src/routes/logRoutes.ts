import { Router } from 'express';
import { getLogs, getLogStats } from '../controllers/logController';

const router = Router();

router.get('/logs', getLogs);
router.get('/logs/stats', getLogStats);

export default router;