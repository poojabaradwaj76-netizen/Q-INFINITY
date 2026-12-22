import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import { simulateCircuit } from './simulator/stateVector.js';
import { GATE_CATALOG } from './simulator/gates.js';
import { generateMentorReply, generateMentorVoice, normalizeMentorMode } from './algorithms/mentorEngine.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export function createQuantumApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'q-infinity-quantum-service' });
  });

  app.get('/gates', (_req, res) => {
    res.json({ gates: GATE_CATALOG });
  });

  app.post('/simulate', (req, res) => {
    const { qubits, shots, gates } = req.body || {};
    const result = simulateCircuit({ qubits, shots, gates });
    res.json(result);
  });

  app.post('/mentor', async (req, res) => {
    try {
      const { question, mode, history } = req.body || {};
      if (!question || !String(question).trim()) {
        return res.status(400).json({ error: 'Question is required.' });
      }
      const reply = await generateMentorReply({
        question: String(question).trim(),
        mode: normalizeMentorMode(mode),
        history: Array.isArray(history) ? history : []
      });
      res.json(reply);
    } catch (err) {
      const status = Number(err?.status) || 502;
      res.status(status).json({ error: err?.message || 'AI Mentor error.' });
    }
  });

  app.post('/mentor/speak', async (req, res) => {
    try {
      const { text, voice, mode } = req.body || {};
      if (!text || !String(text).trim()) {
        return res.status(400).json({ error: 'Text is required for voice explanation.' });
      }
      const result = await generateMentorVoice({
        text: String(text).trim(),
        voice: String(voice || 'Kore'),
        mode: normalizeMentorMode(mode)
      });
      res.json(result);
    } catch (err) {
      const status = Number(err?.status) || 502;
      res.status(status).json({ error: err?.message || 'Voice tutor error.' });
    }
  });

  return app;
}

const isMain = process.argv[1] && process.argv[1].endsWith('quantum-server.js');
if (isMain) {
  const port = Number(process.env.QUANTUM_SERVICE_PORT) || 4000;
  const app = createQuantumApp();
  app.listen(port, () => {
    console.log(`[Q-INFINITY Quantum Service] running on http://localhost:${port}`);
  });
}
