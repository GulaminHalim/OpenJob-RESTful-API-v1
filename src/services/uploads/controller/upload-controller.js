import fs from 'fs/promises';
import path from 'path';
import ClientError from '../../../exceptions/client-error.js';
import response from '../../../utils/response.js';
import { UPLOAD_FOLDER } from '../storage/storage-config.js';
import NotFoundError from '../../../exceptions/not-found-error.js';

export const uploadDocuments = async (req, res, next) => {
  try {
    if (!req.file) {
      return next(new ClientError('File is required'));
    }

    const document = {
      documentId: req.file.filename,
      filename: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
    };

    return response(res, 201, 'success', document);
  } catch (error) {
    return next(error);
  }
};

export const getAllDocuments = async (req, res, next) => {
  try {
    // Read all files from upload folder
    const files = await fs.readdir(UPLOAD_FOLDER, {
      withFileTypes: true,
    });

    // Filter PDF files only
    const pdfFiles = files.filter(
      (file) =>
        file.isFile() && path.extname(file.name).toLowerCase() === '.pdf',
    );

    // Create document list
    const host = process.env.HOST || 'localhost';
    const port = process.env.PORT || 3000;

    const documents = pdfFiles.map((file) => {
      const encodedFilename = encodeURIComponent(file.name);

      return {
        id: file.name,
        filename: file.name,
        fileLocation: `http://${host}:${port}/uploads/${encodedFilename}`,
      };
    });

    return response(res, 200, 'success', { documents });
  } catch (error) {
    return next(error);
  }
};

export const getDocumentById = async (req, res, next) => {
  try {
    const { documentId } = req.params;

    // Validate document ID
    if (
      path.basename(documentId) !== documentId ||
      path.extname(documentId).toLowerCase() !== '.pdf'
    ) {
      throw new NotFoundError('Invalid document ID');
    }

    // Get document path
    const filePath = path.join(UPLOAD_FOLDER, documentId);

    // Check whether document exists
    await fs.access(filePath);

    // Send PDF file
    return res
      .type('application/pdf')
      .attachment(documentId)
      .sendFile(filePath, (error) => {
        if (error) {
          if (res.headersSent) return next(error);
          return next(error);
        }
      });
  } catch (error) {
    if (error.code === 'ENOENT') {
      return next(new ClientError('Document not found'));
    }

    return next(error);
  }
};

export const deleteDocumentById = async (req, res, next) => {
  const { documentId } = req.params;

  // Validasi documentId
  if (
    path.basename(documentId) !== documentId ||
    path.extname(documentId).toLowerCase() !== '.pdf'
  ) {
    return next(new ClientError('Invalid document ID'));
  }

  const filePath = path.join(UPLOAD_FOLDER, documentId);

  try {
    // Hapus file PDF dari folder penyimpanan
    await fs.unlink(filePath);

    return response(res, 200, 'Document successfully deleted', {
      documentId,
    });
  } catch (error) {
    // Jika file tidak ditemukan
    if (error.code === 'ENOENT') {
      return next(new ClientError('Document not found'));
    }

    return next(error);
  }
};
