import express from 'express';
import topicController from '../controllers/topicController.js';
import { validate } from '../middleware/validate.js';
import { createTopicSchema, updateTopicSchema } from '../validators/topicValidator.js';
import { paramsWithId } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createTopicSchema), topicController.create);
router.get('/', topicController.getAll);
router.get('/:id', validate(paramsWithId, 'params'), topicController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateTopicSchema), topicController.update);
router.put('/:id/status', validate(paramsWithId, 'params'), topicController.updateStatus);
router.delete('/:id', validate(paramsWithId, 'params'), topicController.delete);

export default router;
