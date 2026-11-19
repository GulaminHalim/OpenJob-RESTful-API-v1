import { Router } from 'express';
import { exportApplications } from '../controller/export-controller.js';
import authenticateToken from '../../../middlewares/auth.js';
import validate from '../../../middlewares/validate.js';
import { exportPayloadSchema } from '../validator/schema.js';

const router = Router();

router.post(
  '/export/applications/:id',
  authenticateToken,
  validate(exportPayloadSchema),
  exportApplications,
);

export default router;
