import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { listNotes, addNote, editNote, removeNote } from '../controllers/noteController.js';

const router = Router();
router.use(optionalAuth);
router.get('/', listNotes);
router.post('/', addNote);
router.put('/:id', editNote);
router.delete('/:id', removeNote);

export default router;
