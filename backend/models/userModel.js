import { query, isMysqlConnected, readLocalStore, writeLocalStore } from '../config/db.js';

export async function upsertUser({ uid, email, displayName }) {
  if (isMysqlConnected()) {
    await query(
      `INSERT INTO users (firebase_uid, email, display_name)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE email = VALUES(email), display_name = VALUES(display_name)`,
      [uid, email || `${uid}@local.qinfinity`, displayName || 'Curious learner']
    );
    const rows = await query('SELECT * FROM users WHERE firebase_uid = ?', [uid]);
    const user = rows[0];
    if (user) {
      await query(
        `INSERT IGNORE INTO user_profiles (user_id, learning_level) VALUES (?, 'Beginner explorer')`,
        [user.id]
      );
    }
    return user;
  }

  const db = readLocalStore();
  const existing = db.users[uid] || {
    id: uid,
    firebase_uid: uid,
    email: email || '',
    display_name: displayName || 'Curious learner',
    learning_level: 'Beginner explorer',
    reduce_motion: false,
    learning_reminders: false,
    study_minutes: 0
  };
  if (email) existing.email = email;
  if (displayName) existing.display_name = displayName;
  db.users[uid] = existing;
  writeLocalStore(db);
  return existing;
}

export async function getProfileByUid(uid) {
  if (isMysqlConnected()) {
    const rows = await query(
      `SELECT u.id, u.firebase_uid, u.email, u.display_name, p.learning_level, p.reduce_motion, p.learning_reminders, p.study_minutes
       FROM users u
       LEFT JOIN user_profiles p ON p.user_id = u.id
       WHERE u.firebase_uid = ?`,
      [uid]
    );
    return rows[0] || null;
  }
  const db = readLocalStore();
  return db.users[uid] || null;
}

export async function updatePreferences(uid, { displayName, learningLevel, reduceMotion, learningReminders }) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid, displayName });
    if (displayName) {
      await query('UPDATE users SET display_name = ? WHERE id = ?', [displayName, user.id]);
    }
    await query(
      `UPDATE user_profiles
       SET learning_level = COALESCE(?, learning_level),
           reduce_motion = COALESCE(?, reduce_motion),
           learning_reminders = COALESCE(?, learning_reminders)
       WHERE user_id = ?`,
      [
        learningLevel ?? null,
        reduceMotion === undefined ? null : Boolean(reduceMotion),
        learningReminders === undefined ? null : Boolean(learningReminders),
        user.id
      ]
    );
    return getProfileByUid(uid);
  }

  const db = readLocalStore();
  const user = await upsertUser({ uid, displayName });
  if (displayName !== undefined) user.display_name = displayName;
  if (learningLevel !== undefined) user.learning_level = learningLevel;
  if (reduceMotion !== undefined) user.reduce_motion = Boolean(reduceMotion);
  if (learningReminders !== undefined) user.learning_reminders = Boolean(learningReminders);
  db.users[uid] = user;
  writeLocalStore(db);
  return user;
}
