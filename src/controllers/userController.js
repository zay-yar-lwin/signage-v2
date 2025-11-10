import {
  listUsers as serviceListUsers,
  createUser as serviceCreateUser,
  getUserById as serviceGetUserById,
  updateUser as serviceUpdateUser,
  deleteUser as serviceDeleteUser
} from '../services/userService.js';

import { errMsg as friendlyMessage } from '../shared/error.js';

export function listUsers(req, res) {
  try {
    const users = serviceListUsers();
    console.log(req.user);
    res.render('dashboard/users', { users, user: req.user, error: null, title: 'User Management' });
  } catch (err) {
    console.error('Error listing users:', err);
    res.render('dashboard/users', { users: [],user: req.user, error: 'Unable to load users.', title: 'User Management' });
  }
}

export function showCreateUser(req, res) {
  res.render('dashboard/createUser', { user: req.user, error: null });
}

export function handleCreateUser(req, res) {
  const { username, password, access_level } = req.body;
  try {
    const created = serviceCreateUser({ username, password, access_level, createdBy: req.user && req.user.username });
    return res.redirect('/api/users');
  } catch (err) {
    const msg = friendlyMessage(err) || 'Error creating user. Please try again.';
    return res.render('dashboard/createUser', {user: req.user, error: msg });
  }
}

export function handleDeleteUser(req, res) {
  const id = req.params.id;
  try {
    serviceDeleteUser({ id, actorId: req.user && req.user.id });
    return res.redirect('/api/users');
  } catch (err) {
    const users = serviceListUsers();
    const msg = friendlyMessage(err) || 'Error deleting user.';
    return res.render('dashboard/users', { users, user: req.user ,error: msg, title: 'User Management' });
  }
}

export function showEditUser(req, res) {
  try {
    const user = serviceGetUserById(req.params.id);

    if (!user) {
      return res.render('dashboard/editUser', { user: null, error: 'User not found.' , success: null});
    }
    return res.render('dashboard/editUser', { user, error: null , success: null});
  } catch (err) {
    console.error('Error fetching user for edit:', err);
    return res.render('dashboard/editUser', { user: null, error: 'Error loading user.', success: null });
  }
}

export function handleEditUser(req, res) {
  const id = req.params.id;
  const { username, password, access_level } = req.body;
  try {
    serviceUpdateUser({ id, newUsername: username, newPassword: password, newAccessLevel: access_level, actorId: req.user && req.user.id });
    return res.redirect('/api/users');
  } catch (err) {
    const msg = friendlyMessage(err) || 'Error updating user. Please try again.';
    // Try to load user to repopulate form, otherwise pass null
    let user = null;
    try { user = serviceGetUserById(id); } catch (e) { /* ignore */ }
    return res.render('dashboard/editUser', { user, error: msg , success: false});
  }
}
