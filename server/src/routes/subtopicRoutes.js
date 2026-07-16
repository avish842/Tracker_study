import express from 'express';
import subtopicController from '../controllers/subtopicController.js';
import { validate } from '../middleware/validate.js';
import { createSubtopicSchema, updateSubtopicSchema } from '../validators/topicValidator.js';
import { paramsWithId } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createSubtopicSchema), subtopicController.create);
router.get('/', subtopicController.getByTopic);
router.get('/:id', validate(paramsWithId, 'params'), subtopicController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateSubtopicSchema), subtopicController.update);
router.put('/:id/toggle-complete', validate(paramsWithId, 'params'), subtopicController.toggleComplete);
router.delete('/:id', validate(paramsWithId, 'params'), subtopicController.delete);

export default router;
