import { nanoid } from 'nanoid';

import CompanyRepositories from '../repositories/company-repositories.js';
import response from '../../../utils/response.js';
import NotFoundError from '../../../exceptions/not-found-error.js';

export const getAllCompanies = async (req, res, next) => {
  const companies = await CompanyRepositories.getAllCompanies();

  return response(res, 200, 'Companies berhasil ditampilkan', { companies });
};

export const getCompanyById = async (req, res, next) => {
  const { id } = req.params;

  const result = await CompanyRepositories.getCompanyById(id);

  // Menambahkan header sumber data
  res.setHeader('X-Data-Source', result.source);

  if (!result.company) {
    return next(new NotFoundError('Company tidak ditemukan'));
  }

  return response(res, 200, 'Company berhasil ditampilkan', result.company);
};

export const createCompany = async (req, res, next) => {
  const { name, location, description } = req.validated;

  const company = await CompanyRepositories.createCompany({
    id: nanoid(16),
    name,
    location,
    description,
  });

  return response(res, 201, 'Company berhasil ditambahkan', company);
};

export const updateCompany = async (req, res, next) => {
  const { id } = req.params;
  const { name, location, description } = req.validated;

  const company = await CompanyRepositories.updateCompany(id, {
    name,
    location,
    description,
  });

  if (!company) {
    return next(new NotFoundError('Company tidak ditemukan'));
  }

  return response(res, 200, 'Company berhasil diperbarui', company);
};

export const deleteCompany = async (req, res, next) => {
  const { id } = req.params;

  const company = await CompanyRepositories.deleteCompany(id);

  if (!company) {
    return next(new NotFoundError('Company tidak ditemukan'));
  }

  return response(res, 200, 'Company berhasil dihapus', company);
};
