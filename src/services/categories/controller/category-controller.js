import { nanoid } from 'nanoid';

import CategoryRepositories from '../repositories/category-repositories.js';
import response from '../../../utils/response.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import InvariantError from '../../../exceptions/invariant-error.js';

export const getAllCategories = async (req, res, next) => {
  const categories = await CategoryRepositories.getAllCategories();

  return response(res, 200, 'Categories berhasil ditampilkan', { categories });
};

export const getCategoryById = async (req, res, next) => {
  const { id } = req.params;

  const category = await CategoryRepositories.getCategoryById(id);

  if (!category) {
    return next(new NotFoundError('Category tidak ditemukan'));
  }

  return response(res, 200, 'Category berhasil ditampilkan', category);
};

export const createCategory = async (req, res, next) => {
  const { name } = req.validated;

  const isCategoryExist =
    await CategoryRepositories.verifyNewCategoryName(name);

  if (isCategoryExist) {
    return next(
      new InvariantError(
        'Gagal menambahkan category. Nama category sudah digunakan.',
      ),
    );
  }

  const category = await CategoryRepositories.createCategory({
    id: nanoid(16),
    name,
  });

  return response(res, 201, 'Category berhasil ditambahkan', category);
};

export const updateCategory = async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.validated;

  const existingCategory = await CategoryRepositories.getCategoryById(id);

  if (!existingCategory) {
    return next(new NotFoundError('Category tidak ditemukan'));
  }

  const isCategoryExist =
    await CategoryRepositories.verifyCategoryNameForUpdate(id, name);

  if (isCategoryExist) {
    return next(
      new InvariantError(
        'Gagal memperbarui category. Nama category sudah digunakan.',
      ),
    );
  }

  const category = await CategoryRepositories.updateCategory(id, {
    name,
  });

  return response(res, 200, 'Category berhasil diperbarui', category);
};

export const deleteCategory = async (req, res, next) => {
  const { id } = req.params;

  const category = await CategoryRepositories.deleteCategory(id);

  if (!category) {
    return next(new NotFoundError('Category tidak ditemukan'));
  }

  return response(res, 200, 'Category berhasil dihapus', category);
};
