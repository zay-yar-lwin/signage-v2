export function isAdmin(req, res, next) {
  // req.user is populated by the JWT auth middleware
  if (req.user && req.user.access_level === 'admin') return next();
  // Not authorized
  // If request expects HTML, redirect; otherwise send 403
  const accepts = req.headers.accept || '';
  if (accepts.includes('text/html')) return res.status(403).render('dashboard/forbidden', { user: req.user && req.user.username, error: 'Forbidden' });
  return res.status(403).json({ error: 'Forbidden' });
}

export function isEditorOrAdmin(req, res, next) {
  if (req.user && (req.user.access_level === 'editor' || req.user.access_level === 'admin')) return next();
  // Not authorized
  const accepts = req.headers.accept || '';
  if (accepts.includes('text/html')) return res.status(403).render('dashboard/forbidden', { user: req.user && req.user.username,error: 'Forbidden' });
  return res.status(403).json({ error: 'Forbidden' });
}