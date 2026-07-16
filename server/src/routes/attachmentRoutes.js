import express from 'express';
import attachmentController from '../controllers/attachmentController.js';
import { validate } from '../middleware/validate.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.use(authenticate);

router.post('/upload', upload.single('file'), attachmentController.upload);
router.get('/', validate(paginationSchema, 'query'), attachmentController.getAll);
router.get('/related', attachmentController.getByRelated);
router.get('/:id', validate(paramsWithId, 'params'), attachmentController.getById);
router.delete('/:id', validate(paramsWithId, 'params'), attachmentController.delete);

export default router;
