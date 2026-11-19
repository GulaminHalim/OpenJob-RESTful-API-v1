/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('jobs', {
    id: {
      type: 'VARCHAR(50)',
      primaryKey: true,
    },
    company_id: {
      type: 'VARCHAR(50)',
      notNull: true,
      references: '"companies"',
      onDelete: 'SET NULL',
    },
    category_id: {
      type: 'VARCHAR(50)',
      notNull: false,
      references: '"categories"',
      onDelete: 'SET NULL',
    },
    title: {
      type: 'TEXT',
      notNull: true,
    },
    description: {
      type: 'TEXT',
      notNull: true,
    },
    job_type: {
      type: 'TEXT',
      notNull: true,
    },
    experience_level: {
      type: 'TEXT',
      notNull: true,
    },
    location_type: {
      type: 'TEXT',
      notNull: true,
    },
    location_city: {
      type: 'TEXT',
      notNull: true,
    },
    salary_min: {
      type: 'BIGINT',
      notNull: false,
    },
    salary_max: {
      type: 'BIGINT',
      notNull: false,
    },
    is_salary_visible: {
      type: 'BOOLEAN',
      notNull: true,
      default: true,
    },
    status: {
      type: 'TEXT',
      notNull: true,
      default: 'open',
    },
    created_at: {
      type: 'TEXT',
      notNull: true,
    },
    updated_at: {
      type: 'TEXT',
      notNull: true,
    },
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('jobs');
};
