import { Router } from 'express';

import JobController from '../controller/job-controller.js';
import jobSchema from '../validator/schema.js';

import authenticateToken from '../../../middlewares/auth.js';
import validate from '../../../middlewares/validate.js';
import BookmarkController from '../../bookmarks/controller/bookmark-controller.js';

const router = Router();

// PUBLIC ENDPOINTS

router.get('/jobs', JobController.getAllJobs);

// POST /jobs/:jobId/bookmark
router.post(
  '/jobs/:jobId/bookmark',
  authenticateToken,
  BookmarkController.createBookmark,
);

// GET /jobs/:jobId/bookmark/:id
router.get(
  '/jobs/:jobId/bookmark/:id',
  authenticateToken,
  BookmarkController.getBookmarkById,
);

// DELETE /jobs/:jobId/bookmark
router.delete(
  '/jobs/:jobId/bookmark',
  authenticateToken,
  BookmarkController.deleteBookmark,
);

router.get('/jobs/company/:companyId', JobController.getJobsByCompany);

router.get('/jobs/category/:categoryId', JobController.getJobsByCategory);

router.get('/jobs/:id', JobController.getJobById);

// PROTECTED ENDPOINTS

router.post(
  '/jobs',
  authenticateToken,
  validate(jobSchema),
  JobController.createJob,
);

router.put(
  '/jobs/:id',
  authenticateToken,
  validate(jobSchema),
  JobController.updateJob,
);

router.delete('/jobs/:id', authenticateToken, JobController.deleteJob);

export default router;
