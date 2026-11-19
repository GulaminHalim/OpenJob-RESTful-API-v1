import { nanoid } from 'nanoid';

import BookmarkRepositories from '../repositories/bookmark-repositories.js';
import response from '../../../utils/response.js';
import { NotFoundError, InvariantError } from '../../../exceptions/index.js';

class BookmarkController {
  // 1. POST /jobs/:jobId/bookmark
  async createBookmark(req, res, next) {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;

      const id = `bookmark-${nanoid(16)}`;

      const bookmarkId = await BookmarkRepositories.createBookmark({
        id,
        user_id: userId,
        job_id: jobId,
      });

      return response(res, 201, 'Bookmark berhasil ditambahkan', {
        id: bookmarkId,
      });
    } catch (error) {
      if (error.code === '23505') {
        return next(new InvariantError('Pekerjaan ini sudah ada di bookmark'));
      }

      if (error.code === '23503') {
        return next(new NotFoundError('User atau pekerjaan tidak ditemukan'));
      }

      return next(error);
    }
  }

  // 2. GET /jobs/:jobId/bookmark/:id
  async getBookmarkById(req, res, next) {
    try {
      const { jobId, id } = req.params;
      const userId = req.user.id;

      const bookmark = await BookmarkRepositories.getBookmarkById(jobId, id);

      if (!bookmark || bookmark.user_id !== userId) {
        throw new NotFoundError('Bookmark tidak ditemukan');
      }

      return response(
        res,
        200,
        'Detail bookmark berhasil ditampilkan',
        bookmark,
      );
    } catch (error) {
      return next(error);
    }
  }

  // 3. DELETE /jobs/:jobId/bookmark
  async deleteBookmark(req, res, next) {
    try {
      const { jobId } = req.params;
      const userId = req.user.id;

      const bookmarkId = await BookmarkRepositories.deleteBookmark(
        userId,
        jobId,
      );

      if (!bookmarkId) {
        throw new NotFoundError('Bookmark tidak ditemukan');
      }

      return response(res, 200, 'Bookmark berhasil dihapus', {
        id: bookmarkId,
      });
    } catch (error) {
      return next(error);
    }
  }

  // 4. GET /bookmarks
  async getBookmarksByUser(req, res, next) {
    try {
      const userId = req.user.id;

      const bookmarks = await BookmarkRepositories.getBookmarksByUser(userId);

      return response(res, 200, 'Daftar bookmark berhasil ditampilkan', {
        bookmarks,
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default new BookmarkController();
