import { getAllLessons, getLessonBySlug } from '../models/lessonModel.js';

export async function listLessons(_req, res, next) {
  try {
    const lessons = await getAllLessons();
    res.json({ lessons });
  } catch (err) {
    next(err);
  }
}

export async function getLesson(req, res, next) {
  try {
    const lesson = await getLessonBySlug(req.params.slug);
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }
    res.json({ lesson });
  } catch (err) {
    next(err);
  }
}
