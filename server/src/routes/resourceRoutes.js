import express from 'express';
import resourceController from '../controllers/resourceController.js';
import { validate } from '../middleware/validate.js';
import { createResourceSchema, updateResourceSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createResourceSchema), resourceController.create);
router.get('/', validate(paginationSchema, 'query'), resourceController.getAll);
router.get('/:id', validate(paramsWithId, 'params'), resourceController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateResourceSchema), resourceController.update);
router.put('/:id/favorite', validate(paramsWithId, 'params'), resourceController.toggleFavorite);
router.delete('/:id', validate(paramsWithId, 'params'), resourceController.delete);

export default router;
