import { Pool } from 'pg';

class BookmarkRepositories {
  constructor() {
    this.pool = new Pool();
  }

  // 1. Create bookmark
  async createBookmark({ id, user_id, job_id }) {
    const query = {
      text: `
        INSERT INTO bookmarks (
          id,
          user_id,
          job_id,
          created_at
        )
        VALUES ($1, $2, $3, $4)
        RETURNING id
      `,
      values: [id, user_id, job_id, new Date().toISOString()],
    };

    const result = await this.pool.query(query);
    return result.rows[0].id;
  }

  // 2. Get bookmark detail by job and bookmark ID
  async getBookmarkById(jobId, bookmarkId) {
    const query = {
      text: `
        SELECT
          bookmarks.*,
          jobs.title AS job_title,
          companies.name AS company_name
        FROM bookmarks
        INNER JOIN jobs
          ON bookmarks.job_id = jobs.id
        INNER JOIN companies
          ON jobs.company_id = companies.id
        WHERE bookmarks.job_id = $1
          AND bookmarks.id = $2
      `,
      values: [jobId, bookmarkId],
    };

    const result = await this.pool.query(query);
    return result.rows[0];
  }

  // 3. Delete bookmark by user and job
  async deleteBookmark(userId, jobId) {
    const query = {
      text: `
        DELETE FROM bookmarks
        WHERE user_id = $1
          AND job_id = $2
        RETURNING id
      `,
      values: [userId, jobId],
    };

    const result = await this.pool.query(query);
    return result.rows[0]?.id;
  }

  // 4. Get all bookmarks by logged-in user

  async getBookmarksByUser(userId) {
    const query = {
      text: `
      SELECT
        bookmarks.*,
        jobs.title AS job_title,
        jobs.description AS job_description,
        jobs.job_type,
        jobs.experience_level,
        jobs.location_type,
        jobs.location_city,
        companies.name AS company_name,
        jobs.company_id,
        jobs.category_id,
        jobs.salary_min,
        jobs.salary_max,
        jobs.is_salary_visible,
        jobs.status,
        jobs.updated_at AS update_at_jobs
      FROM bookmarks
      INNER JOIN jobs
        ON bookmarks.job_id = jobs.id
      INNER JOIN companies
        ON jobs.company_id = companies.id
      WHERE bookmarks.user_id = $1
      ORDER BY bookmarks.created_at DESC
    `,
      values: [userId],
    };

    const result = await this.pool.query(query);
    return result.rows;
  }
}

export default new BookmarkRepositories();
