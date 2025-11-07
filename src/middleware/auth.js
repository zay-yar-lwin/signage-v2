import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret';

function parseCookie(header) {
  if (!header) return {};
  return header.split(';').map(s => s.trim()).reduce((acc, part) => {
    const idx = part.indexOf('=');
    if (idx === -1) return acc;
    const key = part.slice(0, idx);
    const val = part.slice(idx + 1);
    acc[key] = decodeURIComponent(val);
    return acc;
  }, {});
}

function isAuthenticated(req, res, next) {
  // try Authorization header first
  const authHeader = req.headers && req.headers.authorization;
  let token = null;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.slice(7);
  } else {
    // fallback to cookie named 'token'
    const cookies = parseCookie(req.headers && req.headers.cookie);
    token = cookies && cookies.token;
  }

  if (!token) return res.redirect('/api/login');

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    return next();
  } catch (err) {
    return res.redirect('/api/login');
  }
}

export default isAuthenticated;
