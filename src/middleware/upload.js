// src/middleware/upload.js
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(__dirname, '..', '..', 'contents', 'uploads');

// ensure dir exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// safe filename generator
function makeFilename(original) {
  const ext = path.extname(original).toLowerCase();
  const name = path.basename(original, ext).replace(/[^a-z0-9-_]/gi, '_');
  return `${Date.now()}-${Math.random().toString(36).slice(2,8)}${ext}`;
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, makeFilename(file.originalname)),
});

function fileFilter(req, file, cb) {
  // basic mime check: allow image and video (tweak as needed)
  const allowed = ['image/png','image/jpeg','image/gif','video/mp4','video/webm'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
}

export const uploadSingle = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // e.g., 10MB
  fileFilter
}).single('media'); // name of the file input in your form