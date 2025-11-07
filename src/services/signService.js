import * as signModel from '../models/signs.js';

import ACCESS_LEVEL from '../shared/constants.js';

import {
  ValidationError,
  ConflictError,
  NotFoundError,
  ForbiddenError,
  ServiceError,
} from '../shared/error.js';



export function listSigns() {
  return signModel.getAllSigns();
}

export function getSignById(id) {
  return signModel.getSignById(id);
}

export function createSign({ title, type, text_content=null, file_path=null, created_by=null , order_index=0}) {
  if (!title || !type) {
    throw new ValidationError('Title and type are required');
  }
  const id = signModel.createSign({ title, type, text_content, file_path, created_by , order_index});
  return signModel.getSignById(id);
}

export function updateSign(id, { title, type, text_content=null, file_path=null, order_index=0  }) {
  const sign = signModel.getSignById(id);
  if (!sign) {
    throw new NotFoundError('Sign not found');
  }

  const changes = signModel.updateSign(id, { title, type, text_content, file_path, order_index });
  if (!changes) {
    throw new ServiceError('No changes applied');
  }
  return signModel.getSignById(id);
}

export function deleteSign(id) {
  const sign = signModel.getSignById(id);
  if (!sign) {
    throw new NotFoundError('Sign not found');
  }

  const changes = signModel.deleteSign(id);
  if (!changes) {
    throw new ServiceError('Failed to delete sign');
  }
  return { deleted: true };
}
