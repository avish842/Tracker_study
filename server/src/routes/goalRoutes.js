import express from 'express';
import goalController from '../controllers/goalController.js';
import { validate } from '../middleware/validate.js';
import { createGoalSchema, updateGoalSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createGoalSchema), goalController.create);
router.get('/', validate(paginationSchema, 'query'), goalController.getAll);
router.get('/active', goalController.getActive);
router.get('/:id', validate(paramsWithId, 'params'), goalController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateGoalSchema), goalController.update);
router.put('/:id/progress', validate(paramsWithId, 'params'), goalController.updateProgress);
router.delete('/:id', validate(paramsWithId, 'params'), goalController.delete);

export default router;
