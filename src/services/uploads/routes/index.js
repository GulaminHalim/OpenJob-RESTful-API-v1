import { Router } from 'express';
import {
  uploadDocuments,
  getAllDocuments,
  getDocumentById,
  deleteDocumentById,
} from '../controller/upload-controller.js';
import authenticateToken from '../../../middlewares/auth.js';
import { upload } from '../storage/storage-config.js';

const router = Router();

router.post(
  '/documents',
  authenticateToken,
  upload.single('document'),
  uploadDocuments,
);

// Get all documents
router.get('/documents', getAllDocuments);

// Get Document By Id
router.get('/documents/:documentId', getDocumentById);

router.delete('/documents/:documentId', authenticateToken, deleteDocumentById);

export default router;
