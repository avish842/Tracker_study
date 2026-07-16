import express from 'express';
import notesController from '../controllers/notesController.js';
import { validate } from '../middleware/validate.js';
import { createNoteSchema, updateNoteSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/', validate(createNoteSchema), notesController.create);
router.get('/', validate(paginationSchema, 'query'), notesController.getAll);
router.get('/tags', notesController.getTags);
router.get('/:id', validate(paramsWithId, 'params'), notesController.getById);
router.put('/:id', validate(paramsWithId, 'params'), validate(updateNoteSchema), notesController.update);
router.put('/:id/pin', validate(paramsWithId, 'params'), notesController.togglePin);
router.put('/:id/favorite', validate(paramsWithId, 'params'), notesController.toggleFavorite);
router.delete('/:id', validate(paramsWithId, 'params'), notesController.delete);

export default router;
