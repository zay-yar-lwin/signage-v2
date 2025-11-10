import * as userModel from '../models/users.js';

import ACCESS_LEVEL from '../shared/constants.js';

import {
  ValidationError,
  ConflictError,
  NotFoundError,
  ForbiddenError,
  ServiceError,
} from '../shared/error.js';

export function sanitizeUser(user) {
  if (!user) return null;
  // Remove sensitive fields
  const { password_hash, ...rest } = user;
  return rest;
}

export function listUsers() {
  const users = userModel.getAllUsers();
  return users.map(sanitizeUser);
}

export function getUserById(id) {
  const user = userModel.findById(id);
  return sanitizeUser(user);
}

export function createUser({ username, password, access_level = 'user', createdBy = null }) {
  if (!username || !password) {
    throw new ValidationError('Username and password are required');
  }
  if (!ACCESS_LEVEL.includes(access_level)) {
    throw new ValidationError('Invalid access level');
  }

  const existing = userModel.findByUsername(username);
  if (existing) {
    throw new ConflictError('Username already taken');
  }

  // Delegate hashing to the model (keeps current model behavior)
  const id = userModel.createUser(username, password, access_level, createdBy);
  const created = userModel.findById(id);
  return sanitizeUser(created);
}

function _countAdmins() {
  const all = userModel.getAllUsers();
  return all.filter((u) => u.access_level === 'admin').length;
}

export function updateUser({ id, newUsername, newPassword, newAccessLevel, actorId = null }) {
  const user = userModel.findById(id);
  const actor = userModel.findById(actorId);

  if (!user) throw new NotFoundError('User not found');

  console.log(user);

  // If changing username, make sure it's not taken by another user
  if (newUsername && newUsername !== user.username) {
    const conflict = userModel.findByUsername(newUsername);
    if (conflict && String(conflict.id) !== String(id)) {
      throw new ConflictError('Username already taken');
    }
  }

  // If demoting the last admin, prevent it
  if (user.access_level === 'admin' && newAccessLevel && newAccessLevel !== 'admin') {
    const admins = _countAdmins();
    if (admins <= 1) {
      throw new ForbiddenError('Cannot demote the last admin');
    }
  }

  // Delegate update (model will hash password if provided)
  const changes = userModel.editUser(id, newUsername, newPassword, newAccessLevel, actor && actor.username);
  if (!changes) throw new ServiceError('No changes applied');
  const updated = userModel.findById(id);
  return sanitizeUser(updated);
}

export function deleteUser({ id, actorId = null }) {
  if (String(id) === String(actorId)) {
    throw new ForbiddenError('You cannot delete your own account');
  }

  const user = userModel.findById(id);
  if (!user) throw new NotFoundError('User not found');

  if (user.access_level === 'admin') {
    const admins = _countAdmins();
    if (admins <= 1) {
      throw new ForbiddenError('Cannot delete the last admin');
    }
  }

  const changes = userModel.deleteUser(id);
  if (!changes) throw new NotFoundError('User not found or already deleted');
  return { deleted: true };
}

export function authenticateUser({ username, password }) {
  if (!username || !password) return null;
  const user = userModel.findByUsername(username);
  if (!user) return null;
  const ok = userModel.verifyPassword(user, password);
  return ok ? sanitizeUser(user) : null;
}

export { ValidationError, ConflictError, NotFoundError, ForbiddenError };
