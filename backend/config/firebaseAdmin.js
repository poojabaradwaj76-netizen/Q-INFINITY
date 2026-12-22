import crypto from 'crypto';

let cachedCerts = null;
let certsExpiry = 0;

async function fetchGoogleCerts() {
  if (cachedCerts && Date.now() < certsExpiry) {
    return cachedCerts;
  }
  const res = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );
  if (!res.ok) throw new Error('Failed to fetch Firebase public certificates');
  const cacheControl = res.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
  const maxAgeSec = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
  cachedCerts = await res.json();
  certsExpiry = Date.now() + maxAgeSec * 1000;
  return cachedCerts;
}

function base64UrlDecode(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  return Buffer.from(str.replace(/-/g, '+').replace(/_/g, '/') + pad, 'base64');
}

export async function verifyFirebaseIdToken(token) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) throw new Error('Invalid Firebase ID token format');

  const header = JSON.parse(base64UrlDecode(parts[0]).toString('utf8'));
  const payload = JSON.parse(base64UrlDecode(parts[1]).toString('utf8'));

  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported token algorithm');
  }

  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp < now) {
    throw new Error('Firebase token expired');
  }

  const expectedProjectId = process.env.FIREBASE_PROJECT_ID;
  if (expectedProjectId && payload.aud !== expectedProjectId) {
    throw new Error('Firebase token audience mismatch');
  }

  const certs = await fetchGoogleCerts();
  const cert = certs[header.kid];
  if (!cert) throw new Error('Unknown Firebase signing key');

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${parts[0]}.${parts[1]}`);
  const valid = verifier.verify(cert, base64UrlDecode(parts[2]));
  if (!valid) throw new Error('Invalid Firebase token signature');

  return {
    uid: payload.user_id || payload.sub,
    email: payload.email || '',
    displayName: payload.name || (payload.email ? payload.email.split('@')[0] : 'Quantum learner')
  };
}
