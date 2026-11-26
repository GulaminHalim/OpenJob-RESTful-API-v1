import { Pool } from 'pg';

class JobRepositories {
  constructor() {
    this.pool = new Pool();
  }

  // 1. Mengambil semua lowongan kerja & Mengambil semua lowongan kerja berdasarkan title

  async getAllJobs(title) {
    const query = {
      text: `
      SELECT
        jobs.id,
        jobs.company_id,
        companies.name AS company_name,
        jobs.category_id,
        categories.name AS category_name,
        jobs.title,
        jobs.description,
        jobs.job_type,
        jobs.experience_level,
        jobs.location_type,
        jobs.location_city,
        jobs.salary_min,
        jobs.salary_max,
        jobs.is_salary_visible,
        jobs.status
      FROM jobs
      INNER JOIN companies
        ON jobs.company_id = companies.id
      LEFT JOIN categories
        ON jobs.category_id = categories.id
      WHERE ($1::TEXT IS NULL OR jobs.title ILIKE $1)
      ORDER BY jobs.created_at DESC
    `,
      values: [title ? `%${title}%` : null],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 2. Mengambil detail lowongan berdasarkan ID
  async getJobById(id) {
    const query = {
      text: `
        SELECT
          jobs.*,
          companies.name AS company_name,
          categories.name AS category_name
        FROM jobs
        INNER JOIN companies
          ON jobs.company_id = companies.id
        LEFT JOIN categories
          ON jobs.category_id = categories.id
        WHERE jobs.id = $1
      `,
      values: [id],
    };

    const result = await this.pool.query(query);
    return result.rows[0];
  }

  // 3. Mengambil lowongan berdasarkan perusahaan
  async getJobsByCompany(companyId) {
    const query = {
      text: `
        SELECT
          jobs.*,
          companies.name AS company_name,
          categories.name AS category_name
        FROM jobs
        INNER JOIN companies
          ON jobs.company_id = companies.id
        LEFT JOIN categories
          ON jobs.category_id = categories.id
        WHERE jobs.company_id = $1
        ORDER BY jobs.created_at DESC
      `,
      values: [companyId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 4. Mengambil lowongan berdasarkan kategori
  async getJobsByCategory(categoryId) {
    const query = {
      text: `
        SELECT
          jobs.*,
          companies.name AS company_name,
          categories.name AS category_name
        FROM jobs
        INNER JOIN companies
          ON jobs.company_id = companies.id
        LEFT JOIN categories
          ON jobs.category_id = categories.id
        WHERE jobs.category_id = $1
        ORDER BY jobs.created_at DESC
      `,
      values: [categoryId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }

  // 5. Membuat lowongan kerja
  async createJob({
    id,
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city,
    salary_min,
    salary_max,
    is_salary_visible,
    status,
  }) {
    const query = {
      text: `
        INSERT INTO jobs (
          id,
          company_id,
          category_id,
          title,
          description,
          job_type,
          experience_level,
          location_type,
          location_city,
          salary_min,
          salary_max,
          is_salary_visible,
          status,
          created_at,
          updated_at
        )
        VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10, $11, $12, $13, $14, $15
        )
        RETURNING id
      `,
      values: [
        id,
        company_id,
        category_id || null,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city ?? null,
        salary_min ?? null,
        salary_max ?? null,
        is_salary_visible ?? true,
        status ?? 'open',
        new Date().toISOString(),
        new Date().toISOString(),
      ],
    };

    const result = await this.pool.query(query);
    return result.rows[0].id;
  }

  // 6. Memperbarui lowongan kerja
  async updateJob(
    id,
    {
      company_id,
      category_id,
      title,
      description,
      job_type,
      experience_level,
      location_type,
      location_city,
      salary_min,
      salary_max,
      is_salary_visible,
      status,
    },
  ) {
    const query = {
      text: `
        UPDATE jobs
        SET
          company_id = $1,
          category_id = $2,
          title = $3,
          description = $4,
          job_type = $5,
          experience_level = $6,
          location_type = $7,
          location_city = $8,
          salary_min = $9,
          salary_max = $10,
          is_salary_visible = $11,
          status = $12,
          updated_at = $13
        WHERE id = $14
        RETURNING id
      `,
      values: [
        company_id,
        category_id || null,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min ?? null,
        salary_max ?? null,
        is_salary_visible,
        status,
        new Date().toISOString(),
        id,
      ],
    };

    const result = await this.pool.query(query);
    return result.rows[0]?.id;
  }

  // 7. Menghapus lowongan kerja
  async deleteJob(id) {
    const query = {
      text: `
        DELETE FROM jobs
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await this.pool.query(query);
    return result.rows[0]?.id;
  }
}

export default new JobRepositories();
