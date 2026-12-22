import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { askMentor, speakMentor, listMentorHistory, resetMentorHistory } from '../controllers/mentorController.js';

const router = Router();
router.use(optionalAuth);
router.get('/history', listMentorHistory);
router.post('/ask', askMentor);
router.post('/speak', speakMentor);
router.delete('/history', resetMentorHistory);

export default router;
