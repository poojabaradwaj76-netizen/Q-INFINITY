import { getQuestionsByLevel, saveQuizResult } from '../models/quizModel.js';

export async function listQuestions(req, res, next) {
  try {
    const level = req.query.level === 'advanced' ? 'advanced' : 'beginner';
    const questions = await getQuestionsByLevel(level);
    res.json({ level, questions });
  } catch (err) {
    next(err);
  }
}

export async function submitQuiz(req, res, next) {
  try {
    const { level, score, total, correctedMistakes } = req.body || {};
    if (typeof score !== 'number' || typeof total !== 'number' || total <= 0) {
      return res.status(400).json({ error: 'Valid quiz score and total are required.' });
    }
    const result = await saveQuizResult(req.user.uid, {
      level,
      score,
      total,
      correctedMistakes: Number(correctedMistakes) || 0
    });
    res.status(201).json({ result });
  } catch (err) {
    next(err);
  }
}
