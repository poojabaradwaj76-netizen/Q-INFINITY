import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_DB_PATH = path.resolve(__dirname, '../data/local-store.json');

let pool = null;
let mysqlConnected = false;

export async function initDatabase() {
  if (process.env.DB_HOST && process.env.DB_NAME) {
    try {
      pool = mysql.createPool({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'q_infinity',
        waitForConnections: true,
        connectionLimit: 10
      });
      await pool.query('SELECT 1');
      mysqlConnected = true;
      console.log('[Q-INFINITY DB] Connected to MySQL database:', process.env.DB_NAME);
      return;
    } catch (err) {
      mysqlConnected = false;
      pool = null;
      console.warn('[Q-INFINITY DB] MySQL unavailable, using persistent local JSON fallback:', err.message);
    }
  } else {
    console.log('[Q-INFINITY DB] DB_HOST/DB_NAME not set, using persistent local JSON fallback (MySQL schema ready in /database/schema.sql)');
  }
}

export function isMysqlConnected() {
  return mysqlConnected;
}

export async function query(sql, params = []) {
  if (!pool || !mysqlConnected) {
    throw new Error('MYSQL_UNAVAILABLE');
  }
  const [rows] = await pool.execute(sql, params);
  return rows;
}

export function readLocalStore() {
  try {
    if (!fs.existsSync(LOCAL_DB_PATH)) {
      fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
      const initial = {
        users: {},
        notes: {},
        progress: {},
        quizResults: {},
        simulations: [],
        mentorMessages: {}
      };
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2));
      return initial;
    }
    return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf8'));
  } catch {
    return { users: {}, notes: {}, progress: {}, quizResults: {}, simulations: [], mentorMessages: {} };
  }
}

export function writeLocalStore(data) {
  fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2));
}
