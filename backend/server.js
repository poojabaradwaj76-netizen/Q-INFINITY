import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import { initDatabase, isMysqlConnected } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';
import { createQuantumApp } from '../quantum-service/quantum-server.js';

import authRoutes from './routes/authRoutes.js';
import lessonRoutes from './routes/lessonRoutes.js';
import noteRoutes from './routes/noteRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import simulatorRoutes from './routes/simulatorRoutes.js';
import mentorRoutes from './routes/mentorRoutes.js';
import contentRoutes from './routes/contentRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const frontendDir = path.join(rootDir, 'frontend');
const firebaseDir = path.join(rootDir, 'firebase');

dotenv.config({ path: path.join(rootDir, '.env') });

const app = express();
app.use(cors());
app.use(express.json());

// Health & Runtime Diagnostics
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'q-infinity-backend',
    mysqlConnected: isMysqlConnected()
  });
});

// Public Firebase Web Config Endpoint (only non-secret client keys)
app.get('/api/firebase-public-config', (_req, res) => {
  if (!process.env.FIREBASE_API_KEY) {
    return res.json({ configured: false });
  }
  res.json({
    configured: true,
    config: {
      apiKey: process.env.FIREBASE_API_KEY,
      authDomain: process.env.FIREBASE_AUTH_DOMAIN,
      projectId: process.env.FIREBASE_PROJECT_ID,
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.FIREBASE_APP_ID
    }
  });
});

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/lessons', lessonRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/simulator', simulatorRoutes);
app.use('/api/mentor', mentorRoutes);
app.use('/api/content', contentRoutes);

// Serve Firebase public config & Frontend HTML5/CSS3/Vanilla JS files
app.use('/firebase', express.static(firebaseDir));
app.use(express.static(frontendDir));

// Fallback to index.html for root
app.get('/', (_req, res) => {
  res.sendFile(path.join(frontendDir, 'index.html'));
});

app.use(errorHandler);

async function start() {
  await initDatabase();

  // Start Quantum Service on its dedicated port if not running separately
  const quantumPort = Number(process.env.QUANTUM_SERVICE_PORT) || 4000;
  try {
    const qApp = createQuantumApp();
    const qServer = qApp.listen(quantumPort, () => {
      console.log(`[Q-INFINITY Quantum Service] listening on http://localhost:${quantumPort}`);
    });
    qServer.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.log(`[Q-INFINITY Quantum Service] already running on port ${quantumPort}`);
      }
    });
  } catch (err) {
    console.warn('[Q-INFINITY Quantum Service] inline start note:', err.message);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`[Q-INFINITY Backend + Frontend] running on http://localhost:${port}`);
  });
}

start();
