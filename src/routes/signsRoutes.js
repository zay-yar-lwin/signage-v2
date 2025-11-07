import express from 'express';
import isAuthenticated from '../middleware/auth.js';
import {isEditorOrAdmin} from '../middleware/accessLevel.js';
import {
  listSigns,
  showCreateSign,
  handleCreateSign,
  showEditSign,
  handleEditSign,
  handleDeleteSign 
} from '../controllers/signController.js';

const router = express.Router();

router.use(isAuthenticated);

// User can view signs
router.get('/', listSigns);

router.use(isEditorOrAdmin);

//only editor and admin access level
// show user form
router.get('/new', showCreateSign);

// Create user
router.post('/new', handleCreateSign);

// show Edit User form
router.get('/edit/:id', showEditSign);

// Edit user
router.post('/edit/:id', handleEditSign);

// Delete user
router.post('/delete/:id', handleDeleteSign);

export default router;
