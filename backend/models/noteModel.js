import { query, isMysqlConnected, readLocalStore, writeLocalStore } from '../config/db.js';
import { upsertUser } from './userModel.js';

export async function getNotesByUid(uid) {
  if (isMysqlConnected()) {
    try {
      const user = await upsertUser({ uid });
      return await query(
        'SELECT id, title, topic, source_url AS sourceUrl, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
        [user.id]
      );
    } catch {
      const user = await upsertUser({ uid });
      return query(
        'SELECT id, title, topic, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
        [user.id]
      );
    }
  }
  const db = readLocalStore();
  return db.notes[uid] || [];
}

export async function createNote(uid, { title, topic, sourceUrl, body }) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    try {
      const res = await query(
        'INSERT INTO notes (user_id, title, topic, source_url, body) VALUES (?, ?, ?, ?, ?)',
        [user.id, title, topic || 'Foundations', sourceUrl || null, body]
      );
      const rows = await query(
        'SELECT id, title, topic, source_url AS sourceUrl, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE id = ?',
        [res.insertId]
      );
      return rows[0];
    } catch {
      const res = await query(
        'INSERT INTO notes (user_id, title, topic, body) VALUES (?, ?, ?, ?)',
        [user.id, title, topic || 'Foundations', body]
      );
      const rows = await query(
        'SELECT id, title, topic, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE id = ?',
        [res.insertId]
      );
      return { ...rows[0], sourceUrl: sourceUrl || '' };
    }
  }
  const db = readLocalStore();
  const list = db.notes[uid] || [];
  const note = {
    id: `note-${Date.now()}`,
    title,
    topic: topic || 'Foundations',
    sourceUrl: sourceUrl || '',
    body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  list.unshift(note);
  db.notes[uid] = list;
  writeLocalStore(db);
  return note;
}

export async function updateNote(uid, noteId, { title, topic, sourceUrl, body }) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    try {
      await query(
        'UPDATE notes SET title = ?, topic = ?, source_url = ?, body = ? WHERE id = ? AND user_id = ?',
        [title, topic || 'Foundations', sourceUrl || null, body, noteId, user.id]
      );
      const rows = await query(
        'SELECT id, title, topic, source_url AS sourceUrl, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE id = ? AND user_id = ?',
        [noteId, user.id]
      );
      return rows[0] || null;
    } catch {
      await query(
        'UPDATE notes SET title = ?, topic = ?, body = ? WHERE id = ? AND user_id = ?',
        [title, topic || 'Foundations', body, noteId, user.id]
      );
      const rows = await query(
        'SELECT id, title, topic, body, created_at AS createdAt, updated_at AS updatedAt FROM notes WHERE id = ? AND user_id = ?',
        [noteId, user.id]
      );
      return rows[0] ? { ...rows[0], sourceUrl: sourceUrl || '' } : null;
    }
  }
  const db = readLocalStore();
  const list = db.notes[uid] || [];
  const idx = list.findIndex((n) => String(n.id) === String(noteId));
  if (idx === -1) return null;
  list[idx] = {
    ...list[idx],
    title,
    topic: topic || list[idx].topic,
    sourceUrl: typeof sourceUrl === 'string' ? sourceUrl : list[idx].sourceUrl || '',
    body,
    updatedAt: new Date().toISOString()
  };
  db.notes[uid] = list;
  writeLocalStore(db);
  return list[idx];
}

export async function deleteNote(uid, noteId) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    const res = await query('DELETE FROM notes WHERE id = ? AND user_id = ?', [noteId, user.id]);
    return res.affectedRows > 0;
  }
  const db = readLocalStore();
  const list = db.notes[uid] || [];
  const next = list.filter((n) => String(n.id) !== String(noteId));
  if (next.length === list.length) return false;
  db.notes[uid] = next;
  writeLocalStore(db);
  return true;
}
