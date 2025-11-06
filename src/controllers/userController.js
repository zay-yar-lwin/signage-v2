import { getAllUsers, createUser, findByUsername, findById, deleteUser, editUser } from '../models/user.js';

export function listUsers(req, res) {
  const users = getAllUsers();
  res.render('dashboard/users', { users, error: null, title: 'User Management' });
}

export function showCreateUser(req, res) {
  res.render('dashboard/createUser', { error: null });
}

export function handleCreateUser(req, res) {
  const { username, password, access_level } = req.body;
  if (!username || !password || !access_level) return res.render('dashboard/createUser', { error: 'All fields are required.' });
  if (findByUsername(username)) return res.render('dashboard/createUser', { error: 'Username already taken.' });
  try {
    createUser(username, password, access_level, req.user.username);
    return res.redirect('/api/users');
  } catch (err) {
    return res.render('dashboard/createUser', { error: 'Error creating user. Please try again.' });
  }
}

export function handleDeleteUser(req, res) {
  const id = req.params.id;
  if (String(req.user && req.user.id) === String(id)) {
    return res.render('dashboard/users', { users: getAllUsers(), error: 'You cannot delete your own account.' });
  }
  deleteUser(id);
  return res.redirect('/api/users');
}

export function showEditUser(req, res) {
    const user = findById(req.params.id);
    if (!user) {
      return res.render('dashboard/editUser', { user: null, error: 'User not found.' });
    }
    return res.render('dashboard/editUser', { user, error: null });
}

export function handleEditUser(req, res) {
  const id = req.params.id;
  const { username, password, access_level } = req.body;
  try {
    editUser(id, username, password, access_level);
    return res.redirect('/api/users');
  } catch (err) {
    return res.render('dashboard/editUser', { user: null, error: 'Error updating user. Please try again.' });
  }
}
