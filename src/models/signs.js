import db from '../db/sql.js';

export function createSign({ title, type, text_content=null, file_path=null, created_by=null , order_index=0, duration=5}) {

  
  const stmt = db.prepare('INSERT INTO signs (title, type, text_content, file_path, created_by, order_index, duration) VALUES (?, ?, ?, ?,?,?, ?)');
  const info = stmt.run(title, type, text_content, file_path, created_by, order_index, duration);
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

export function updateSign(id, { title, type, text_content=undefined, file_path=undefined, order_index=undefined, duration=undefined }) {

  const sign = db.prepare('SELECT * FROM signs WHERE id = ?').get(id);
  if (!sign) {
    throw new Error('Sign not found');
  }

  // Treat `undefined` as "leave unchanged". Allow `null` to explicitly clear a field.
  const updatedTitle = typeof title === 'undefined' ? sign.title : title;
  const updatedType = typeof type === 'undefined' ? sign.type : type;
  const updatedTextContent = typeof text_content === 'undefined' ? sign.text_content : text_content;
  const updatedFilePath = typeof file_path === 'undefined' ? sign.file_path : file_path;
  const updatedOrderIndex = typeof order_index === 'undefined' ? sign.order_index : order_index;
  const updatedDuration = typeof duration === 'undefined' ? sign.duration : duration;

  const stmt = db.prepare('UPDATE signs SET title = ?, type = ?, text_content = ?, file_path = ?, order_index= ?, duration= ? WHERE id = ?');
  const info = stmt.run(updatedTitle, updatedType, updatedTextContent, updatedFilePath, updatedOrderIndex, updatedDuration, id);
  return info.changes;
}

export function deleteSign(id) {
  const stmt = db.prepare('DELETE FROM signs WHERE id = ?');
  const info = stmt.run(id);
  return info.changes;
}

function swapIndexOrder(f_orderIndex, s_orderIndex) {
  
}