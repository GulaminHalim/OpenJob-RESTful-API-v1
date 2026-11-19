import { nanoid } from 'nanoid';

import JobRepositories from '../repositories/job-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError } from '../../../exceptions/index.js';

class JobController {
  // 1. GET /jobs
  async getAllJobs(req, res, next) {
    try {
      const { title } = req.query;

      const jobs = await JobRepositories.getAllJobs(title);

      return response(res, 200, 'Lowongan kerja berhasil ditampilkan', {
        jobs,
      });
    } catch (error) {
      return next(error);
    }
  }

  // 2. GET /jobs/:id
  async getJobById(req, res, next) {
    try {
      const { id } = req.params;

      const job = await JobRepositories.getJobById(id);

      if (!job) {
        throw new NotFoundError('Lowongan kerja tidak ditemukan');
      }

      return response(
        res,
        200,
        'Detail lowongan kerja berhasil ditampilkan',
        job,
      );
    } catch (error) {
      return next(error);
    }
  }

  // 3. GET /jobs/company/:companyId
  async getJobsByCompany(req, res, next) {
    try {
      const { companyId } = req.params;

      const jobs = await JobRepositories.getJobsByCompany(companyId);

      return response(
        res,
        200,
        'Lowongan kerja berdasarkan perusahaan berhasil ditampilkan',
        { jobs },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 4. GET /jobs/category/:categoryId
  async getJobsByCategory(req, res, next) {
    try {
      const { categoryId } = req.params;

      const jobs = await JobRepositories.getJobsByCategory(categoryId);

      return response(
        res,
        200,
        'Lowongan kerja berdasarkan kategori berhasil ditampilkan',
        { jobs },
      );
    } catch (error) {
      return next(error);
    }
  }

  // 5. POST /jobs
  async createJob(req, res, next) {
    try {
      const id = `job-${nanoid(16)}`;

      const jobId = await JobRepositories.createJob({
        id,
        ...req.validated,
      });

      return response(res, 201, 'Lowongan kerja berhasil dibuat', {
        id,
        jobId,
      });
    } catch (error) {
      return next(error);
    }
  }

  // 6. PUT /jobs/:id
  async updateJob(req, res, next) {
    try {
      const { id } = req.params;

      const jobId = await JobRepositories.updateJob(id, req.validated);

      if (!jobId) {
        throw new NotFoundError('Lowongan kerja tidak ditemukan');
      }

      return response(res, 200, 'Lowongan kerja berhasil diperbarui', {
        jobId,
      });
    } catch (error) {
      return next(error);
    }
  }

  // 7. DELETE /jobs/:id
  async deleteJob(req, res, next) {
    try {
      const { id } = req.params;

      const jobId = await JobRepositories.deleteJob(id);

      if (!jobId) {
        throw new NotFoundError('Lowongan kerja tidak ditemukan');
      }

      return response(res, 200, 'Lowongan kerja berhasil dihapus', { jobId });
    } catch (error) {
      return next(error);
    }
  }
}

export default new JobController();
