import bcrypt from 'bcrypt';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbDir = path.join(__dirname, '..', '..', 'database');

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'database.sqlite');

const db = new Database(dbPath);
db.pragma('foreign_keys = ON');


try {
  db.exec(`
    -- USERS Table
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      access_level TEXT NOT NULL CHECK(access_level IN ('user', 'editor', 'admin')),
      created_at TEXT DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
      created_by TEXT,
      FOREIGN KEY (created_by) REFERENCES users(username)
    );

   -- SIGNS Table
    CREATE TABLE IF NOT EXISTS signs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('image', 'video', 'text', 'url')),
      text_content TEXT,
      file_path TEXT,
      order_index INTEGER DEFAULT 1,
      duration INTEGER DEFAULT 5,
      created_at TEXT DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
      created_by TEXT,
      FOREIGN KEY (created_by) REFERENCES users(username)
    );
  `);
} catch (err) {
  console.error('Error creating tables:', err);
  throw err;
}


// Create a default admin user if none exists
const adminUser = db.prepare('SELECT * FROM users WHERE access_level = ?').get('admin');
if (!adminUser) {
  const hashedPassword = bcrypt.hashSync('admin', 10);
  db.prepare('INSERT INTO users (username, password_hash, access_level, created_by) VALUES (?, ?,?,?)').run('default', hashedPassword, 'admin',null);
}


export default db;