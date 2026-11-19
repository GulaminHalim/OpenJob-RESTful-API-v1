import express from 'express';

import BookmarkController from '../controller/bookmark-controller.js';
import authenticateToken from '../../../middlewares/auth.js';

const router = express.Router();

// GET /bookmarks
router.get(
  '/bookmarks',
  authenticateToken,
  BookmarkController.getBookmarksByUser,
);

export default router;
