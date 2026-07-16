import express from 'express';
import studySessionController from '../controllers/studySessionController.js';
import { validate } from '../middleware/validate.js';
import { startSessionSchema, endSessionSchema } from '../validators/resourceValidators.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/start', validate(startSessionSchema), studySessionController.startSession);
router.put('/:id/end', validate(paramsWithId, 'params'), validate(endSessionSchema), studySessionController.endSession);
router.get('/active', studySessionController.getActiveSession);
router.get('/history', validate(paginationSchema, 'query'), studySessionController.getHistory);
router.get('/:id', validate(paramsWithId, 'params'), studySessionController.getById);
router.delete('/:id', validate(paramsWithId, 'params'), studySessionController.delete);

export default router;
