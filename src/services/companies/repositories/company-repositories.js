import { Pool } from 'pg';
import CacheService from '../../../cache/redis-service.js';

class CompanyRepositories {
  constructor() {
    this.pool = new Pool();
    this.cacheService = new CacheService();
  }

  async getAllCompanies() {
    const query = {
      text: 'SELECT * FROM companies ORDER BY created_at DESC',
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getCompanyById(id) {
    const cacheKey = `company:${id}`;

    // 1. Periksa data di Redis
    const cachedCompany = await this.cacheService.get(cacheKey);

    // 2. Jika cache ditemukan, ambil data dari Redis
    if (cachedCompany !== null) {
      return {
        company: JSON.parse(cachedCompany),
        source: 'cache',
      };
    }

    // 3. Jika cache miss, ambil data dari PostgreSQL
    const query = {
      text: 'SELECT * FROM companies WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);
    const company = result.rows[0];

    // 4. Simpan data ke Redis jika perusahaan ditemukan
    if (company) {
      await this.cacheService.set(cacheKey, JSON.stringify(company));
    }

    return {
      company,
      source: 'database',
    };
  }

  async createCompany({ id, name, location, description }) {
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const query = {
      text: `
        INSERT INTO companies
        (id, name, location, description, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
      `,
      values: [id, name, location, description, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    // Hapus cache perusahaan setelah berhasil dibuat
    await this.cacheService.delete(`company:${id}`);

    return result.rows[0];
  }

  async updateCompany(id, { name, location, description }) {
    const updatedAt = new Date().toISOString();

    const query = {
      text: `
        UPDATE companies
        SET name = $1,
            location = $2,
            description = $3,
            updated_at = $4
        WHERE id = $5
        RETURNING *
      `,
      values: [name, location, description, updatedAt, id],
    };

    const result = await this.pool.query(query);

    // Hapus cache perusahaan setelah berhasil diperbarui
    if (result.rows[0]) {
      await this.cacheService.delete(`company:${id}`);
    }

    return result.rows[0];
  }

  async deleteCompany(id) {
    const query = {
      text: `
        DELETE FROM companies
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await this.pool.query(query);

    // Hapus cache perusahaan setelah berhasil dihapus
    if (result.rows[0]) {
      await this.cacheService.delete(`company:${id}`);
    }

    return result.rows[0];
  }
}

export default new CompanyRepositories();
