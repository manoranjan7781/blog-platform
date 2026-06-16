import { Router } from 'express';
import { body } from 'express-validator';
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getAuthors,
} from '../controllers/blogController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/', getBlogs);
router.get('/authors/list', getAuthors);
router.get('/:id', getBlogById);

router.post(
  '/',
  protect,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().isLength({ min: 10 }).withMessage('Content must be at least 10 characters'),
  ],
  validate,
  createBlog
);

router.put(
  '/:id',
  protect,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('content').trim().isLength({ min: 10 }).withMessage('Content must be at least 10 characters'),
  ],
  validate,
  updateBlog
);

router.delete('/:id', protect, deleteBlog);

export default router;
