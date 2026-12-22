import { saveMentorExchange, getMentorHistory, clearMentorHistory } from '../models/simulatorModel.js';
import { generateMentorReply, generateMentorVoice, normalizeMentorMode } from '../../quantum-service/algorithms/mentorEngine.js';

export async function askMentor(req, res, next) {
  try {
    const { question, mode = 'beginner', history = [] } = req.body || {};
    const cleanQuestion = String(question || '').trim();
    if (!cleanQuestion) {
      return res.status(400).json({ error: 'Please enter a question.' });
    }

    const safeMode = normalizeMentorMode(mode);
    const quantumUrl = process.env.QUANTUM_SERVICE_URL || 'http://localhost:4000';
    let reply = null;

    try {
      const response = await fetch(`${quantumUrl}/mentor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: cleanQuestion, mode: safeMode, history })
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok && payload.answer) {
        reply = payload;
      } else {
        return res.status(response.status >= 400 ? response.status : 502).json({
          error: payload.error || 'AI Mentor could not generate a response.'
        });
      }
    } catch {
      // Only fall back to direct in-process module if local quantum-service port is unreachable
      reply = await generateMentorReply({ question: cleanQuestion, mode: safeMode, history });
    }

    await saveMentorExchange(req.user.uid, {
      mode: safeMode,
      question: cleanQuestion,
      answer: reply.answer,
      voiceScript: reply.voiceScript || ''
    });

    res.json(reply);
  } catch (err) {
    if (err?.status && err.status >= 400 && err.status < 600) {
      return res.status(err.status).json({ error: err.message });
    }
    next(err);
  }
}

export async function speakMentor(req, res, next) {
  try {
    const { text, voice = 'Kore', mode = 'beginner' } = req.body || {};
    const cleanText = String(text || '').trim();
    if (!cleanText) {
      return res.status(400).json({ error: 'Explanation text is required.' });
    }

    const safeMode = normalizeMentorMode(mode);
    const quantumUrl = process.env.QUANTUM_SERVICE_URL || 'http://localhost:4000';
    let result = null;

    try {
      const response = await fetch(`${quantumUrl}/mentor/speak`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, voice, mode: safeMode })
      });
      const payload = await response.json().catch(() => ({}));
      if (response.ok && payload.audioBase64) {
        result = payload;
      } else {
        return res.status(response.status >= 400 ? response.status : 502).json({
          error: payload.error || 'Voice tutor could not generate audio.'
        });
      }
    } catch {
      result = await generateMentorVoice({ text: cleanText, voice, mode: safeMode });
    }

    res.json(result);
  } catch (err) {
    if (err?.status && err.status >= 400 && err.status < 600) {
      return res.status(err.status).json({ error: err.message });
    }
    next(err);
  }
}

export async function listMentorHistory(req, res, next) {
  try {
    const messages = await getMentorHistory(req.user.uid);
    res.json({ messages });
  } catch (err) {
    next(err);
  }
}

export async function resetMentorHistory(req, res, next) {
  try {
    await clearMentorHistory(req.user.uid);
    res.json({ cleared: true });
  } catch (err) {
    next(err);
  }
}
