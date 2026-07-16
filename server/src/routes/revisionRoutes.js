import express from 'express';
import revisionController from '../controllers/revisionController.js';
import { validate } from '../middleware/validate.js';
import { reviewRevisionSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', validate(paginationSchema, 'query'), revisionController.getAll);
router.get('/due', revisionController.getDue);
router.post('/:id/review', validate(paramsWithId, 'params'), validate(reviewRevisionSchema), revisionController.review);

export default router;
