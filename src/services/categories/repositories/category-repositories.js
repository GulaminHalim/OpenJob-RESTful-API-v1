import { Pool } from 'pg';

class CategoryRepositories {
  constructor() {
    this.pool = new Pool();
  }

  async getAllCategories() {
    const query = {
      text: 'SELECT * FROM categories ORDER BY created_at DESC',
    };

    const result = await this.pool.query(query);

    return result.rows;
  }

  async getCategoryById(id) {
    const query = {
      text: 'SELECT * FROM categories WHERE id = $1',
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async verifyNewCategoryName(name) {
    const query = {
      text: 'SELECT id FROM categories WHERE name = $1',
      values: [name],
    };

    const result = await this.pool.query(query);

    return result.rows.length > 0;
  }

  async verifyCategoryNameForUpdate(id, name) {
    const query = {
      text: `
        SELECT id FROM categories
        WHERE name = $1 AND id <> $2
      `,
      values: [name, id],
    };

    const result = await this.pool.query(query);

    return result.rows.length > 0;
  }

  async createCategory({ id, name }) {
    const createdAt = new Date().toISOString();
    const updatedAt = createdAt;

    const query = {
      text: `
        INSERT INTO categories
        (id, name, created_at, updated_at)
        VALUES ($1, $2, $3, $4)
        RETURNING *
      `,
      values: [id, name, createdAt, updatedAt],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async updateCategory(id, { name }) {
    const updatedAt = new Date().toISOString();

    const query = {
      text: `
        UPDATE categories
        SET name = $1,
            updated_at = $2
        WHERE id = $3
        RETURNING *
      `,
      values: [name, updatedAt, id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }

  async deleteCategory(id) {
    const query = {
      text: `
        DELETE FROM categories
        WHERE id = $1
        RETURNING id
      `,
      values: [id],
    };

    const result = await this.pool.query(query);

    return result.rows[0];
  }
}

export default new CategoryRepositories();
