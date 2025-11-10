import jwt from 'jsonwebtoken';
import { findByUsername, verifyPassword } from '../models/users.js';

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';
const TOKEN_NAME = process.env.TOKEN_NAME || 'token';

export function showLogin(req, res) {
  const username= null;
  const access_level = null;
  const user = { username: username, access_level: access_level };
  res.render('dashboard/login.ejs', { user: user, error: null });
}

export function handleLogin(req, res) {
  const { username, password } = req.body;
  const user = findByUsername(username);
  if (!user || !verifyPassword(user, password)) {
    return res.render('dashboard/login.ejs', { user: null, error: 'Invalid username or password' });
  }
  const payload = { id: user.id, username: user.username, access_level: user.access_level };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
  res.cookie(TOKEN_NAME, token, { httpOnly: true, sameSite: 'lax' });
  return res.redirect('/api/signs');
}

export function handleLogout(req, res) {
  res.clearCookie(TOKEN_NAME);
  return res.redirect('/api/login');
}
