import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { listQuestions, submitQuiz } from '../controllers/quizController.js';

const router = Router();
router.get('/questions', listQuestions);
router.post('/submit', optionalAuth, submitQuiz);

export default router;
