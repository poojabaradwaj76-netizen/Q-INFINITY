import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { runCircuit, getGateCatalog } from '../controllers/simulatorController.js';

const router = Router();
router.get('/gates', getGateCatalog);
router.post('/run', optionalAuth, runCircuit);

export default router;
