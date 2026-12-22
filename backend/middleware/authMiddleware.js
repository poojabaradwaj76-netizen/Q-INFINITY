import { verifyFirebaseIdToken } from '../config/firebaseAdmin.js';

export async function optionalAuth(req, _res, next) {
  const authHeader = req.headers.authorization || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7).trim();
    if (token) {
      try {
        req.user = await verifyFirebaseIdToken(token);
        return next();
      } catch (err) {
        req.authError = err.message;
      }
    }
  }

  const localSpaceId = req.headers['x-space-id'];
  req.user = {
    uid: localSpaceId ? String(localSpaceId) : 'local-space-default',
    email: '',
    displayName: 'Curious learner',
    isLocal: true
  };
  next();
}

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }
  const token = authHeader.slice(7).trim();
  try {
    req.user = await verifyFirebaseIdToken(token);
    next();
  } catch (err) {
    res.status(401).json({ error: `Invalid or expired session: ${err.message}` });
  }
}
