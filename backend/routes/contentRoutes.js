import { Router } from 'express';
import {
  listExploreConcepts,
  listUnderstandConcepts,
  listResources,
  downloadModuleNotePdf
} from '../controllers/contentController.js';

const router = Router();
router.get('/explore', listExploreConcepts);
router.get('/understand', listUnderstandConcepts);
router.get('/resources', listResources);
router.get('/notes-pdf/:moduleCode', downloadModuleNotePdf);

export default router;
