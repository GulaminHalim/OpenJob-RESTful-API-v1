import { Pool } from 'pg';
import ClientError from '../../../exceptions/client-error.js';

class ApplicationRepositories {
  constructor() {
    this.pool = new Pool();
  }

  // 1. Mengambil semua applications

  async getAllApplications() {
    const query = {
      text: `
      SELECT
        applications.*,
        users.name AS user_name,
        users.email AS user_email,
        jobs.title AS job_title,
        companies.name AS company_name,
        jobs.description AS job_description,
        jobs.job_type,
        jobs.experience_level
      FROM applications
      INNER JOIN users
        ON applications.user_id = users.id
      INNER JOIN jobs
        ON applications.job_id = jobs.id
      INNER JOIN companies
        ON jobs.company_id = companies.id
      ORDER BY applications.created_at DESC
    `,
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 2. Mengambil detail application berdasarkan ID
  async getApplicationById(id) {
    const query = {
      text: `
        SELECT
          applications.*,
          users.name AS user_name,
          users.email AS user_email,
          jobs.title AS job_title,
          companies.name AS company_name
        FROM applications
        INNER JOIN users
          ON applications.user_id = users.id
        INNER JOIN jobs
          ON applications.job_id = jobs.id
        INNER JOIN companies
          ON jobs.company_id = companies.id
        WHERE applications.id = $1
      `,
      values: [id],
    };

    const result = await this.pool.query(query);
    return result.rows[0];
  }

  // 3. Mengambil applications berdasarkan user
  async getApplicationsByUser(userId) {
    const query = {
      text: `
      SELECT
        applications.*,
        users.name AS user_name,
        users.email AS user_email,
        jobs.title AS job_title,
        companies.name AS company_name,
        jobs.description AS job_description,
        jobs.job_type,
        jobs.experience_level,
        jobs.location_type,
        jobs.location_city
      FROM applications
      INNER JOIN users
        ON applications.user_id = users.id
      INNER JOIN jobs
        ON applications.job_id = jobs.id
      INNER JOIN companies
        ON jobs.company_id = companies.id
      WHERE applications.user_id = $1
      ORDER BY applications.created_at DESC
    `,
      values: [userId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 4. Mengambil applications berdasarkan job
  async getApplicationsByJob(jobId) {
    const query = {
      text: `
        SELECT
          applications.*,
          users.name AS user_name,
          users.email AS user_email,
          jobs.title AS job_title,
          companies.name AS company_name
        FROM applications
        INNER JOIN users
          ON applications.user_id = users.id
        INNER JOIN jobs
          ON applications.job_id = jobs.id
        INNER JOIN companies
          ON jobs.company_id = companies.id
        WHERE applications.job_id = $1
        ORDER BY applications.created_at DESC
      `,
      values: [jobId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 5. Membuat application
  async createApplication({ id, user_id, job_id, status }) {
    const timestamp = new Date().toISOString();

    const query = {
      text: `
      INSERT INTO applications (
        id,
        user_id,
        job_id,
        status,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, job_id, status
    `,
      values: [id, user_id, job_id, status, timestamp, timestamp],
    };

    try {
      const result = await this.pool.query(query);
      return result.rows[0];
    } catch (error) {
      if (error.code === '23505') {
        throw new ClientError('Application already exists');
      }

      throw error;
    }
  }

  // 6. Memperbarui status application
  async updateApplication(id, { status }) {
    const query = {
      text: `
        UPDATE applications
        SET
          status = $1,
          updated_at = $2
        WHERE id = $3
        RETURNING id
      `,
      values: [status, new Date().toISOString(), id],
    };

    const result = await this.pool.query(query);
    return result.rows[0]?.id;
  }

  // 7. Menghapus application
  async deleteApplication(id) {
    const query = {
      text: `
        DELETE FROM applications
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await this.pool.query(query);
    return result.rows[0]?.id;
  }
}

export default new ApplicationRepositories();
