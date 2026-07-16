import express from 'express';
import reminderController from '../controllers/reminderController.js';
import { validate } from '../middleware/validate.js';
import { createReminderSchema, updateReminderSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createReminderSchema), reminderController.create);
router.get('/', validate(paginationSchema, 'query'), reminderController.getAll);
router.get('/:id', validate(paramsWithId, 'params'), reminderController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateReminderSchema), reminderController.update);
router.delete('/:id', validate(paramsWithId, 'params'), reminderController.delete);

export default router;
