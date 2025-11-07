import express from 'express';
import ensureAuthenticated from '../middleware/auth.js';
import { getAllSigns } from '../models/signs.js';

const router = express.Router();

router.use(ensureAuthenticated);


router.get('/', (req, res) => {
  const signs = getAllSigns();
  const username = req.user && req.user.username;
  res.render('admin/dashboard', { signs, user: username });
});


export default router;
