import { getProgressSummary, markLessonComplete } from '../models/progressModel.js';

export async function getProgress(req, res, next) {
  try {
    const progress = await getProgressSummary(req.user.uid);
    res.json({ progress });
  } catch (err) {
    next(err);
  }
}

export async function completeLesson(req, res, next) {
  try {
    const { slug } = req.body || {};
    if (!slug) {
      return res.status(400).json({ error: 'Lesson slug is required.' });
    }
    const progress = await markLessonComplete(req.user.uid, String(slug));
    res.json({ progress });
  } catch (err) {
    next(err);
  }
}
