import * as signModel from '../models/signs.js';
import { findByUsername as getUserByName } from '../models/users.js';
import ACCESS_LEVEL from '../shared/constants.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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

export function createSign({ title, type, text_content=null, file_path=null, created_by=null , order_index=0, duration=null}) {
  if (!title || !type) {
    throw new ValidationError('Title and type are required');
  }

  // Validate duration: allow null (use default), otherwise must be integer between 5 and 3600
  let dur = 5;
  if (duration !== null && typeof duration !== 'undefined') {
    const parsed = parseInt(duration, 10);
    if (Number.isNaN(parsed) || parsed < 5 || parsed > 3600) {
      throw new ValidationError('Duration must be a number between 5 and 3600 seconds');
    }
    dur = parsed;
  }

  const usr = getUserByName(created_by);
  if (created_by && !usr) {
    throw new ValidationError('Creating user does not exist');
  }

  const id = signModel.createSign({ title, type, text_content, file_path, created_by , order_index, duration: dur});
  return signModel.getSignById(id);
}

export function updateSign(id, { title, type, text_content=undefined, file_path=undefined, order_index=undefined, duration=undefined  }) {
  const sign = signModel.getSignById(id);
  if (!sign) {
    throw new NotFoundError('Sign not found');
  }
  // If duration provided, validate and pass it through; otherwise pass undefined to signal "no change" to the model
  let durationToPass = undefined;
  if (typeof duration !== 'undefined' && duration !== null) {
    const parsed = parseInt(duration, 10);
    if (Number.isNaN(parsed) || parsed < 5 || parsed > 3600) {
      throw new ValidationError('Duration must be a number between 5 and 3600 seconds');
    }
    durationToPass = parsed;
  }

  // If a new file_path is provided and there's an existing file, delete the old file from disk.
  if (typeof file_path !== 'undefined' && file_path !== null && sign.file_path && sign.file_path !== file_path) {
    try {
      const __dirname = path.dirname(fileURLToPath(import.meta.url));
      const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', '..', 'contents', 'uploads');
      const oldFilename = path.basename(sign.file_path);
      const oldFull = path.join(UPLOAD_DIR, oldFilename);
      if (fs.existsSync(oldFull)) {
        fs.unlinkSync(oldFull);
      }
    } catch (e) {
      // Log and continue; deleting old file is best-effort
      console.warn('Failed to delete old media file:', e && e.message ? e.message : e);
    }
  }

  const changes = signModel.updateSign(id, { title, type, text_content, file_path, order_index, duration: durationToPass });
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
