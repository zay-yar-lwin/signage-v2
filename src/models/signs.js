import db from '../db/sql.js';

export function createSign({ title, type, text_content=null, file_path=null, created_by=null , order_index=0}) {

  
  const stmt = db.prepare('INSERT INTO signs (title, type, text_content, file_path, created_by, order_index) VALUES (?, ?, ?, ?,?,?)');
  const info = stmt.run(title, type, text_content, file_path, created_by, order_index);
  return info.lastInsertRowid;
}

export function getAllSigns() {
  const stmt = db.prepare('SELECT * FROM signs ORDER BY order_index');
  return stmt.all();
}

export function getSignById(id) {
  const stmt = db.prepare('SELECT * FROM signs WHERE id = ?');
  return stmt.get(id);
}

export function updateSign(id, { title, type, text_content=null, file_path=null, order_index=0  }) {

  const sign = db.prepare('SELECT * FROM signs WHERE id = ?').get(id);
  if (!sign) {
    throw new Error('Sign not found');
  }

  const updatedTitle = title || sign.title;
  const updatedType = type || sign.type;
  const updatedTextContent = text_content !== null ? text_content : sign.text_content;
  const updatedFilePath = file_path !== null ? file_path : sign.file_path;
  const updatedOrderIndex = order_index !== 0 ? order_index : sign.order_index;

  const stmt = db.prepare('UPDATE signs SET title = ?, type = ?, text_content = ?, file_path = ?, order_index= ? WHERE id = ?');
  const info = stmt.run(title, type, text_content, file_path, order_index, id);
  return info.changes;
}

export function deleteSign(id) {
  const stmt = db.prepare('DELETE FROM signs WHERE id = ?');
  const info = stmt.run(id);
  return info.changes;
}

function swapIndexOrder(f_orderIndex, s_orderIndex) {
  
}