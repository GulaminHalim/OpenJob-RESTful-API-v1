import express from 'express';

import ApplicationController from '../controller/application-controller.js';

import applicationSchema, {
  updateApplicationSchema,
} from '../validator/schema.js';

import authenticateToken from '../../../middlewares/auth.js';
import validate from '../../../middlewares/validate.js';

const router = express.Router();

// POST /applications
router.post(
  '/applications',
  authenticateToken,
  validate(applicationSchema),
  ApplicationController.createApplication,
);

// GET /applications
router.get(
  '/applications',
  authenticateToken,
  ApplicationController.getAllApplications,
);

// GET /applications/user/:userId
router.get(
  '/applications/user/:userId',
  authenticateToken,
  ApplicationController.getApplicationsByUser,
);

// GET /applications/job/:jobId
router.get(
  '/applications/job/:jobId',
  authenticateToken,
  ApplicationController.getApplicationsByJob,
);

// GET /applications/:id
router.get(
  '/applications/:id',
  authenticateToken,
  ApplicationController.getApplicationById,
);

// PUT /applications/:id
router.put(
  '/applications/:id',
  authenticateToken,
  validate(updateApplicationSchema),
  ApplicationController.updateApplication,
);

// DELETE /applications/:id
router.delete(
  '/applications/:id',
  authenticateToken,
  ApplicationController.deleteApplication,
);

export default router;
