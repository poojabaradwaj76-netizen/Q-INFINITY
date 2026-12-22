import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { askMentor, listMentorHistory, resetMentorHistory } from '../controllers/mentorController.js';

const router = Router();
router.use(optionalAuth);
router.get('/history', listMentorHistory);
router.post('/ask', askMentor);
router.delete('/history', resetMentorHistory);

export default router;
