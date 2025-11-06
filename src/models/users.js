import db from '../db/sql.js';
import bcrypt from 'bcrypt';

const SALT_ROUNDS = process.env.SALT_ROUNDS || 10;

export function createUser(username, password, access_level = 'user', createdBy = null) {
  const hash = bcrypt.hashSync(password, SALT_ROUNDS);
  const stmt = db.prepare('INSERT INTO users (username, password_hash, access_level, created_by) VALUES (?, ?, ?, ?)');
  const info = stmt.run(username, hash, access_level, createdBy);
  return info.lastInsertRowid;
}

export function findByUsername(username) {
  const stmt = db.prepare('SELECT id, username, password_hash, access_level, created_at, created_by FROM users WHERE username = ?');
  return stmt.get(username);
}

export function findById(id) {
  const stmt = db.prepare('SELECT id, username, password_hash, access_level, created_at, created_by FROM users WHERE id = ?');
  return stmt.get(id);
}

export function verifyPassword(user, password) {
  if (!user) return false;
  return bcrypt.compareSync(password, user.password_hash);
}

export function deleteUser(id) {
  const stmt = db.prepare('DELETE FROM users WHERE id = ?');
  const info = stmt.run(id);
  return info.changes;
}

export function getAllUsers() {
  const stmt = db.prepare('SELECT id, username, access_level, created_at, created_by FROM users');
  return stmt.all();
}

export function editUser(id, newUsername, newPassword, newAccessLevel, createdBy=null) {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  if (!user) {
    throw new Error('User not found');
  }

  const updatedUsername = newUsername || user.username;
  const updatedCreatedBy = createdBy || user.created_by;
  const updatedAccessLevel = newAccessLevel || user.access_level;

  let updatedPasswordHash = user.password_hash;
  if (newPassword) {
    updatedPasswordHash = bcrypt.hashSync(newPassword, SALT_ROUNDS);
  }

  const stmt = db.prepare('UPDATE users SET username = ?, password_hash = ?, access_level = ?, created_by = ? WHERE id = ?');
  const info = stmt.run(updatedUsername, updatedPasswordHash, updatedAccessLevel, updatedCreatedBy, id);
  return info.changes;
}
