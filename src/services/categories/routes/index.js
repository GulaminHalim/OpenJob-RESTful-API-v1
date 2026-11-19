import express from 'express';

import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../controller/category-controller.js';

import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import categoryPayloadSchema from '../validator/schema.js';

const router = express.Router();

// PUBLIC ENDPOINTS
router.get('/categories', getAllCategories);
router.get('/categories/:id', getCategoryById);

// PROTECTED ENDPOINTS
router.post(
  '/categories',
  authenticateToken,
  validate(categoryPayloadSchema),
  createCategory,
);

router.put(
  '/categories/:id',
  authenticateToken,
  validate(categoryPayloadSchema),
  updateCategory,
);

router.delete('/categories/:id', authenticateToken, deleteCategory);

export default router;
