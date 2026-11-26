import { nanoid } from 'nanoid';

import ApplicationRepositories from '../repositories/application-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError } from '../../../exceptions/index.js';
import Producer from '../../../services/rabbitmq/producer.js';

class ApplicationController {
  //  -- 1. POST /applications --
  async createApplication(req, res, next) {
    try {
      const id = `application-${nanoid(16)}`;

      const application = await ApplicationRepositories.createApplication({
        id,
        ...req.validated,
      });

      await Producer.sendMessage(application.id);

      return response(
        res,
        201,
        'Lamaran pekerjaan berhasil dikirim',
        application,
      );
    } catch (error) {
      return next(error);
    }
  }

  // 2. GET /applications
  async getAllApplications(req, res, next) {
    try {
      const applications = await ApplicationRepositories.getAllApplications();

      return response(
        res,
        200,
        'Semua lamaran pekerjaan berhasil ditampilkan',
        { applications },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 3. GET /applications/:id
  async getApplicationById(req, res, next) {
    try {
      const { id } = req.params;

      const application = await ApplicationRepositories.getApplicationById(id);

      if (!application) {
        throw new NotFoundError('Lamaran pekerjaan tidak ditemukan');
      }

      return response(
        res,
        200,
        'Detail lamaran pekerjaan berhasil ditampilkan',
        application,
      );
    } catch (error) {
      return next(error);
    }
  }

  // 4. GET /applications/user/:userId
  async getApplicationsByUser(req, res, next) {
    try {
      const { userId } = req.params;

      const applications =
        await ApplicationRepositories.getApplicationsByUser(userId);

      return response(
        res,
        200,
        'Lamaran berdasarkan pengguna berhasil ditampilkan',
        { applications },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 5. GET /applications/job/:jobId
  async getApplicationsByJob(req, res, next) {
    try {
      const { jobId } = req.params;

      const applications =
        await ApplicationRepositories.getApplicationsByJob(jobId);

      return response(
        res,
        200,
        'Lamaran berdasarkan lowongan berhasil ditampilkan',
        { applications },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 6. PUT /applications/:id
  async updateApplication(req, res, next) {
    try {
      const { id } = req.params;

      const applicationId = await ApplicationRepositories.updateApplication(
        id,
        req.validated,
      );

      if (!applicationId) {
        throw new NotFoundError('Lamaran pekerjaan tidak ditemukan');
      }

      return response(
        res,
        200,
        'Status lamaran pekerjaan berhasil diperbarui',
        { applicationId },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 7. DELETE /applications/:id
  async deleteApplication(req, res, next) {
    try {
      const { id } = req.params;

      const applicationId = await ApplicationRepositories.deleteApplication(id);

      if (!applicationId) {
        throw new NotFoundError('Lamaran pekerjaan tidak ditemukan');
      }

      return response(res, 200, 'Lamaran pekerjaan berhasil dihapus', {
        applicationId,
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default new ApplicationController();
