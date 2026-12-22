import { Router } from 'express';
import { listLessons, getLesson } from '../controllers/lessonController.js';

const router = Router();
router.get('/', listLessons);
router.get('/:slug', getLesson);

export default router;
