import { Router } from 'express';
import { optionalAuth } from '../middleware/authMiddleware.js';
import { syncUser, getProfile, savePreferences } from '../controllers/authController.js';

const router = Router();
router.post('/sync', optionalAuth, syncUser);
router.get('/profile', optionalAuth, getProfile);
router.put('/preferences', optionalAuth, savePreferences);

export default router;
