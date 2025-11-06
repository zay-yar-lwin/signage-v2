import bcrypt from 'bcryptjs';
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

// Create users table if it doesn't exist, with error handling
try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      access_level TEXT NOT NULL CHECK(access_level IN ('user', 'editor', 'admin')),
      created_at INTEGER DEFAULT (strftime('%s', 'now')),
      created_by TEXT,
      FOREIGN KEY (created_by) REFERENCES users(username)
    );
  `);
} catch (err) {
  console.error('Error creating users table:', err);
  throw err;
}

try {
  db.exec(`
    -- 1. USERS Table
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      access_level TEXT NOT NULL CHECK(access_level IN ('user', 'editor', 'admin')),
      created_at INTEGER DEFAULT (strftime('%s', 'now')),
      created_by TEXT,
      FOREIGN KEY (created_by) REFERENCES users(username)
    );

    ---

    -- 2. LOCATIONS Table
    CREATE TABLE IF NOT EXISTS locations (
        id         INTEGER PRIMARY KEY,
        name                TEXT NOT NULL,
        address             TEXT NOT NULL
    );

    ---

    -- 3. GROUPS Table
    CREATE TABLE IF NOT EXISTS groups (
        id    INTEGER PRIMARY KEY,
        name        TEXT NOT NULL UNIQUE,
        description TEXT
    );

    ---

    -- 4. PLAYLISTS Table
    CREATE TABLE IF NOT EXISTS playlists (
        id INTEGER PRIMARY KEY,
        name        TEXT NOT NULL UNIQUE,
        description TEXT,
        is_looping  BOOLEAN NOT NULL DEFAULT 1 -- 1 for looping, 0 for play-once
    );

    ---

    -- 5. SIGNS Table
    CREATE TABLE IF NOT EXISTS signs (
        id      INTEGER PRIMARY KEY AUTOINCREMENT,
        title           TEXT NOT NULL,
        file_path       TEXT NOT NULL,
        type            TEXT NOT NULL CHECK(type IN ('Image', 'Video', 'URL', 'Text')),
        duration    INTEGER NOT NULL,
        upload_date     TEXT DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
        uploader      TEXT,
        file_size_bytes INTEGER,

        FOREIGN KEY(uploader) REFERENCES users(username)
    );

    ---

    -- 6. DISPLAYS Table (The correct definition for the devices)
    CREATE TABLE IF NOT EXISTS displays (
        id             INTEGER PRIMARY KEY AUTOINCREMENT,
        name                TEXT NOT NULL,
        serial_number       TEXT UNIQUE,
        -- Operational Details
        status              TEXT NOT NULL CHECK(status IN ('Online', 'Offline', 'Error', 'Maintenance')) DEFAULT 'Offline',
        resolution          TEXT,
        model               TEXT,
        -- Foreign Key Relationships
        location_id         INTEGER NOT NULL,
        group_id            INTEGER,
        current_playlist_id INTEGER,
        -- Tracking/Audit
        last_seen_at        TEXT,
        created_at          TEXT DEFAULT (STRFTIME('%Y-%m-%d %H:%M:%f', 'NOW')),
        updated_at          TEXT,
        -- Foreign Key Constraints
        FOREIGN KEY(location_id) REFERENCES locations(id),
        FOREIGN KEY(group_id) REFERENCES groups(id),
        FOREIGN KEY(current_playlist_id) REFERENCES playlists(id)
    );

    ---

    -- 7. PLAYLIST_ITEMS Table
    CREATE TABLE IF NOT EXISTS playlist_items (
        playlist_item_id    INTEGER PRIMARY KEY,
        playlist_id         INTEGER NOT NULL,
        content_id          INTEGER NOT NULL,
        item_order          INTEGER NOT NULL,
        override_duration   INTEGER,
        -- Enforce uniqueness of content within a playlist
        UNIQUE(playlist_id, content_id),
        -- Foreign Key Constraints
        FOREIGN KEY(playlist_id) REFERENCES playlists(id),
        FOREIGN KEY(content_id) REFERENCES signs(id)
    );
  `);
} catch (err) {
  console.error('Error creating tables:', err);
  throw err;
}


// Create a default admin user if none exists
const adminUser = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');
if (!adminUser) {
  const hashedPassword = bcrypt.hashSync('admin', 10);
  db.prepare('INSERT INTO users (username, password_hash, access_level, created_by) VALUES (?, ?,?,?)').run('admin', hashedPassword, 'admin',null);
}


export default db;