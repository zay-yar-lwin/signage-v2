import express from 'express';
import isAuthenticated from '../middleware/auth.js';
import {isAdmin} from '../middleware/accessLevel.js';
import { listUsers, showCreateUser, handleCreateUser, showEditUser, handleEditUser, handleDeleteUser } from '../controllers/userController.js';

const router = express.Router();

router.use(isAuthenticated);
router.use(isAdmin);

//Admin access level required
// List users
router.get('/', listUsers);

// show user form
router.get('/new', showCreateUser);

// Create user
router.post('/new', handleCreateUser);

// show Edit User form
router.get('/edit/:id', showEditUser);

// Edit user
router.post('/edit/:id', handleEditUser);

// Delete user
router.post('/delete/:id', handleDeleteUser);

export default router;
