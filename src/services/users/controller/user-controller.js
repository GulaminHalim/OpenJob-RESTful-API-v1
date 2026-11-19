import { nanoid } from 'nanoid';

import ClientError from '../../../exceptions/client-error.js';
import NotFoundError from '../../../exceptions/not-found-error.js';
import InvariantError from '../../../exceptions/invariant-error.js';
import response from '../../../utils/response.js';
import UserRepositories from '../repositories/user-repositories.js';
import AuthenticationError from '../../../exceptions/authentication-error.js';
import ApplicationRepositories from '../../applications/repositories/application-repositories.js';
import BookmarkRepositories from '../../bookmarks/repositories/bookmark-repositories.js';

export const createUser = async (req, res, next) => {
  const { name, email, password, role } = req.validated;

  const isEmailExist = await UserRepositories.verifyNewEmail(email);
  if (isEmailExist) {
    return next(
      new InvariantError('Gagal menambahkan user. email sudah digunakan.'),
    );
  }

  const user = await UserRepositories.createUser({
    name,
    email,
    password,
    role,
  });

  if (!user) {
    return next(new InvariantError('User gagal ditambahkan'));
  }

  return response(res, 201, 'User berhasil ditambahkan', user);
};

export const getUserById = async (req, res, next) => {
  const { id } = req.params;
  const user = await UserRepositories.getUserById(id);

  if (!user) {
    return next(new NotFoundError('User tidak ditemukan'));
  }

  return response(res, 200, 'User sukses ditampilkan', user);
};

export const deleteUser = async (req, res, next) => {
  const { id } = req.params;
  const deletedUser = await UserRepositories.deleteUser(id);

  if (!deletedUser) {
    return next(new NotFoundError('User tidak ditemukan'));
  }

  return response(res, 200, 'User berhasil dihapus', deletedUser);
};

export const getProfile = async (req, res, next) => {
  try {
    // Mengambil ID pengguna dari access token
    const { id } = req.user;

    // Mengambil data pengguna dari database
    const user = await UserRepositories.getUserById(id);

    // Jika pengguna tidak ditemukan
    if (!user) {
      return next(new AuthenticationError('User not found'));
    }

    return response(res, 200, 'success', user);
  } catch (error) {
    return next(error);
  }
};

// GET /profile/applications
export const getMyApplications = async (req, res, next) => {
  try {
    const { id: userId } = req.user;

    const applications =
      await ApplicationRepositories.getApplicationsByUser(userId);

    return response(res, 200, 'success', {
      applications,
    });
  } catch (error) {
    return next(error);
  }
};

// GET /profile/bookmarks
export const getMyBookmarks = async (req, res, next) => {
  try {
    const { id: userId } = req.user;

    const bookmarks = await BookmarkRepositories.getBookmarksByUser(userId);

    return response(res, 200, 'success', {
      bookmarks,
    });
  } catch (error) {
    return next(error);
  }
};
