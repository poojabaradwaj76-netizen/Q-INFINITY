import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { getProgress, completeLesson } from '../controllers/progressController.js';

const router = Router();
router.use(optionalAuth);
router.get('/', getProgress);
router.post('/complete', completeLesson);

export default router;
