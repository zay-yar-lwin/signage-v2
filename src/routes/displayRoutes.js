import express from 'express';
import { getAllSigns } from '../models/signs.js';

const router = express.Router();

router.get('/', (req, res) => {
  const signs = getAllSigns();
  const username = req.user && req.user.username;
  res.render('display/display.ejs', { signs, user: username });
});


export default router;
