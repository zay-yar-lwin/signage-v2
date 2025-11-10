import {
    listSigns as serviceListSigns,
    getSignById as serviceGetSignById,
    createSign as serviceCreateSign,
    updateSign as serviceUpdateSign,
    deleteSign as serviceDeleteSign,
} from '../services/signService.js';

import { errMsg as friendlyMessage } from '../shared/error.js';

export function listSigns(req, res) {
  try {
    const signs = serviceListSigns();
    res.render('dashboard/main.ejs', { signs, user: req.user, error: null, title: 'Dashboard' });
  } catch (err) {
    console.error('Error listing signs:', err);
    res.render('dashboard/main.ejs', { signs: [], user: req.user, error: 'Unable to load signs.', title: 'Dashboard' });
  }
}

export function showCreateSign(req, res) {
  res.render('dashboard/addSign.ejs', { user: req.user, error: null });
}

export function handleCreateSign(req, res) {
  try {
    const { title, type, content, url, order_index, duration } = req.body;
    console.log('Creating sign with data:', req.body);
    let file_path = null;
    console.log('req.file:', req.file);
    console.log('req.user:', req.user);
    if (req.file) {
      file_path = `/uploads/${req.file.filename}`;
    }
    // Map form 'content' (used in views) to the service/model's text_content param.
    const text_content = content || url || null;
    const created = serviceCreateSign({
      title,
      type,
      text_content,
      file_path,
      order_index,
      duration,
      created_by: req.user && req.user.username,
    });
    return res.redirect('/api/signs');
  } catch (err) {
    const msg = friendlyMessage(err) || 'Error creating sign. Please try again.';
    return res.render('dashboard/addSign.ejs', { user: req.user, error: msg });
  }
}

export function showEditSign(req, res) {
  try {
    const sign = serviceGetSignById(req.params.id);
    if (!sign) {
      return res.render('dashboard/editSign.ejs', { sign: null, user: req.user, error: 'Sign not found.' });
    }
    return res.render('dashboard/editSign.ejs', { sign, user: req.user, error: null });
  } catch (err) {
    console.error('Error fetching sign for edit:', err);
    return res.render('dashboard/editSign.ejs', { sign: null, user: req.user, error: 'Error loading sign.' });
  }
}

export function handleEditSign(req, res) {
  const id = req.params.id;
  try {
    const { title, type, content, order_index, duration } = req.body;
    // map incoming 'content' to the service/model text_content field
    const text_content = typeof content !== 'undefined' ? content : undefined;
    let file_path;
    if (req.file) {
      file_path = `/uploads/${req.file.filename}`;
    } else {
      // keep undefined -> service/model will keep existing file_path
      file_path = undefined;
    }

    const updated = serviceUpdateSign(id, { title, type, text_content, file_path, order_index, duration });
    return res.redirect('/api/signs');
  } catch (err) {
    const sign = serviceGetSignById(id);
    const msg = friendlyMessage(err) || 'Error updating sign. Please try again.';
    return res.render('dashboard/editSign.ejs', { sign, user: req.user, error: msg });
  }
}

export function handleDeleteSign(req, res) {
  const id = req.params.id;
  try {
    serviceDeleteSign(id);
    return res.redirect('/api/signs');
  } catch (err) {
    const signs = serviceListSigns();
    const msg = friendlyMessage(err) || 'Error deleting sign.';
    return res.render('dashboard/main.ejs', { signs, user: req.user, error: msg, title: 'Dashboard' });
  }
}