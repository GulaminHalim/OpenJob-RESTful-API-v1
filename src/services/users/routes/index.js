import express from 'express';

import {
  createUser,
  getUserById,
  deleteUser,
  getProfile,
  getMyApplications,
  getMyBookmarks,
} from '../controller/user-controller.js';
import validate from '../../../middlewares/validate.js';
import userPayloadSchema from '../validator/schema.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = express.Router();

router.post('/users', validate(userPayloadSchema), createUser);
router.get('/users/:id', getUserById);
router.delete('/users/:id', deleteUser);

router.get('/profile', authenticateToken, getProfile);
router.get('/profile/applications', authenticateToken, getMyApplications);
router.get('/profile/bookmarks', authenticateToken, getMyBookmarks);

export default router;
