import { Router } from 'express';
import { body } from 'express-validator';
import { getComments, createComment, deleteComment } from '../controllers/commentController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.get('/:blogId', getComments);

router.post(
  '/:blogId',
  protect,
  [body('text').trim().notEmpty().withMessage('Comment text is required')],
  validate,
  createComment
);

router.delete('/:id', protect, deleteComment);

export default router;
