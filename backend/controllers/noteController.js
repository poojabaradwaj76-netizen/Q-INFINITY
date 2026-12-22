import { getNotesByUid, createNote, updateNote, deleteNote } from '../models/noteModel.js';

export async function listNotes(req, res, next) {
  try {
    const notes = await getNotesByUid(req.user.uid);
    res.json({ notes });
  } catch (err) {
    next(err);
  }
}

function sanitizeSourceUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  try {
    const parsed = new URL(val);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }
  return '';
}

export async function addNote(req, res, next) {
  try {
    const { title, topic, sourceUrl, body } = req.body || {};
    if (!title || !body) {
      return res.status(400).json({ error: 'Note title and body are required.' });
    }
    const note = await createNote(req.user.uid, {
      title: String(title).trim(),
      topic: String(topic || 'Foundations').trim(),
      sourceUrl: sanitizeSourceUrl(sourceUrl),
      body: String(body).trim()
    });
    res.status(201).json({ note });
  } catch (err) {
    next(err);
  }
}

export async function editNote(req, res, next) {
  try {
    const { title, topic, sourceUrl, body } = req.body || {};
    const updated = await updateNote(req.user.uid, req.params.id, {
      title: String(title || '').trim(),
      topic: String(topic || 'Foundations').trim(),
      sourceUrl: sanitizeSourceUrl(sourceUrl),
      body: String(body || '').trim()
    });
    if (!updated) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    res.json({ note: updated });
  } catch (err) {
    next(err);
  }
}

export async function removeNote(req, res, next) {
  try {
    const deleted = await deleteNote(req.user.uid, req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Note not found.' });
    }
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
}
