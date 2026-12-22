import { query, isMysqlConnected, readLocalStore, writeLocalStore } from '../config/db.js';
import { upsertUser } from './userModel.js';
import { getAllLessons } from './lessonModel.js';

export async function getProgressSummary(uid) {
  const lessons = await getAllLessons();

  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    const completedRows = await query(
      'SELECT lesson_slug, completed_at FROM learning_progress WHERE user_id = ? AND completed = TRUE',
      [user.id]
    );
    const completedSlugs = completedRows.map((r) => r.lesson_slug);
    if (!completedSlugs.includes('introduction')) completedSlugs.push('introduction');

    const quizRows = await query(
      'SELECT level, score, total, percentage, corrected_mistakes, created_at FROM quiz_results WHERE user_id = ? ORDER BY created_at DESC',
      [user.id]
    );
    const noteRows = await query('SELECT COUNT(*) AS cnt FROM notes WHERE user_id = ?', [user.id]);
    const simRows = await query('SELECT COUNT(*) AS cnt FROM simulator_activities WHERE user_id = ?', [user.id]);
    const mentorRows = await query('SELECT COUNT(*) AS cnt FROM mentor_messages WHERE user_id = ?', [user.id]);
    const profileRows = await query('SELECT study_minutes FROM user_profiles WHERE user_id = ?', [user.id]);

    const avgQuizScore = quizRows.length
      ? Math.round(quizRows.reduce((acc, q) => acc + q.percentage, 0) / quizRows.length)
      : 0;
    const correctedMistakes = quizRows.reduce((acc, q) => acc + (q.corrected_mistakes || 0), 0);

    return {
      completedLessons: completedSlugs,
      totalLessons: lessons.length,
      completionPercent: Math.round((completedSlugs.length / lessons.length) * 100),
      quizAttempts: quizRows.length,
      averageQuizScore: avgQuizScore,
      notesCount: noteRows[0]?.cnt || 0,
      simulationsCount: simRows[0]?.cnt || 0,
      mentorAnswers: mentorRows[0]?.cnt || 0,
      correctedMistakes,
      studyMinutes: profileRows[0]?.study_minutes || completedSlugs.length * 6,
      recentQuizzes: quizRows.slice(0, 5)
    };
  }

  const db = readLocalStore();
  const completedLessons = db.progress[uid] || ['introduction'];
  const quizzes = db.quizResults[uid] || [];
  const notes = db.notes[uid] || [];
  const sims = (db.simulations || []).filter((s) => s.uid === uid);
  const mentor = db.mentorMessages[uid] || [];

  const avgQuizScore = quizzes.length
    ? Math.round(quizzes.reduce((acc, q) => acc + q.percentage, 0) / quizzes.length)
    : 0;
  const correctedMistakes = quizzes.reduce((acc, q) => acc + (q.correctedMistakes || 0), 0);

  return {
    completedLessons,
    totalLessons: lessons.length,
    completionPercent: Math.round((completedLessons.length / lessons.length) * 100),
    quizAttempts: quizzes.length,
    averageQuizScore: avgQuizScore,
    notesCount: notes.length,
    simulationsCount: sims.length,
    mentorAnswers: mentor.length,
    correctedMistakes,
    studyMinutes: completedLessons.length * 6,
    recentQuizzes: quizzes.slice(0, 5)
  };
}

export async function markLessonComplete(uid, lessonSlug) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    await query(
      `INSERT INTO learning_progress (user_id, lesson_slug, completed)
       VALUES (?, ?, TRUE)
       ON DUPLICATE KEY UPDATE completed = TRUE, completed_at = CURRENT_TIMESTAMP`,
      [user.id, lessonSlug]
    );
    await query(
      'UPDATE user_profiles SET study_minutes = study_minutes + 6 WHERE user_id = ?',
      [user.id]
    );
    return getProgressSummary(uid);
  }

  const db = readLocalStore();
  const list = db.progress[uid] || ['introduction'];
  if (!list.includes(lessonSlug)) {
    list.push(lessonSlug);
  }
  db.progress[uid] = list;
  writeLocalStore(db);
  return getProgressSummary(uid);
}
