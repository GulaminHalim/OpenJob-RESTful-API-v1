import express from 'express';

import {
  getAllCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
} from '../controller/company-controller.js';

import validate from '../../../middlewares/validate.js';
import authenticateToken from '../../../middlewares/auth.js';
import companyPayloadSchema from '../validator/schema.js';

const router = express.Router();

// PUBLIC ENDPOINTS
router.get('/companies', getAllCompanies);
router.get('/companies/:id', getCompanyById);

// PROTECTED ENDPOINTS
router.post(
  '/companies',
  authenticateToken,
  validate(companyPayloadSchema),
  createCompany,
);

router.put(
  '/companies/:id',
  authenticateToken,
  validate(companyPayloadSchema),
  updateCompany,
);

router.delete('/companies/:id', authenticateToken, deleteCompany);

export default router;
