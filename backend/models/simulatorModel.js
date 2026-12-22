import { query, isMysqlConnected, readLocalStore, writeLocalStore } from '../config/db.js';
import { upsertUser } from './userModel.js';

export async function recordSimulation(uid, { qubits, shots, gates, results }) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    await query(
      'INSERT INTO simulator_activities (user_id, qubits, shots, gates_json, probabilities_json) VALUES (?, ?, ?, ?, ?)',
      [user.id, qubits, shots, JSON.stringify(gates), JSON.stringify(results)]
    );
    return;
  }

  const db = readLocalStore();
  db.simulations = db.simulations || [];
  db.simulations.unshift({
    id: `sim-${Date.now()}`,
    uid,
    qubits,
    shots,
    gates,
    createdAt: new Date().toISOString()
  });
  db.simulations = db.simulations.slice(0, 100);
  writeLocalStore(db);
}

export async function saveMentorExchange(uid, { mode, question, answer, voiceScript = '' }) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    await query(
      'INSERT INTO mentor_messages (user_id, mode, question, answer) VALUES (?, ?, ?, ?)',
      [user.id, mode === 'advanced' ? 'advanced' : 'beginner', question, answer]
    );
    return;
  }

  const db = readLocalStore();
  const list = db.mentorMessages[uid] || [];
  list.push({
    id: `msg-${Date.now()}`,
    mode,
    question,
    answer,
    voiceScript: voiceScript || '',
    createdAt: new Date().toISOString()
  });
  db.mentorMessages[uid] = list.slice(-50);
  writeLocalStore(db);
}

export async function getMentorHistory(uid) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    return query(
      'SELECT id, mode, question, answer, created_at AS createdAt FROM mentor_messages WHERE user_id = ? ORDER BY created_at ASC LIMIT 30',
      [user.id]
    );
  }
  const db = readLocalStore();
  return db.mentorMessages[uid] || [];
}

export async function clearMentorHistory(uid) {
  if (isMysqlConnected()) {
    const user = await upsertUser({ uid });
    await query('DELETE FROM mentor_messages WHERE user_id = ?', [user.id]);
    return;
  }
  const db = readLocalStore();
  db.mentorMessages[uid] = [];
  writeLocalStore(db);
}
