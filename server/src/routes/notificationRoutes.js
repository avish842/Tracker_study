import express from 'express';
import notificationController from '../controllers/notificationController.js';
import { validate } from '../middleware/validate.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', validate(paginationSchema, 'query'), notificationController.getAll);
router.get('/unread-count', notificationController.getUnreadCount);
router.put('/read-all', notificationController.markAllRead);
router.put('/:id/read', validate(paramsWithId, 'params'), notificationController.markRead);

export default router;
