import express from 'express';
import subjectController from '../controllers/subjectController.js';
import { validate } from '../middleware/validate.js';
import { createSubjectSchema, updateSubjectSchema } from '../validators/subjectValidator.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/v1/subjects:
 *   post:
 *     summary: Create a subject
 *     tags: [Subjects]
 */
router.post('/', validate(createSubjectSchema), subjectController.create);

/**
 * @swagger
 * /api/v1/subjects:
 *   get:
 *     summary: Get all subjects
 *     tags: [Subjects]
 */
router.get('/', validate(paginationSchema, 'query'), subjectController.getAll);

/**
 * @swagger
 * /api/v1/subjects/{id}:
 *   get:
 *     summary: Get subject by ID
 *     tags: [Subjects]
 */
router.get('/:id', validate(paramsWithId, 'params'), subjectController.getById);

/**
 * @swagger
 * /api/v1/subjects/{id}/topics:
 *   get:
 *     summary: Get all topics for a subject
 *     tags: [Subjects]
 */
router.get('/:id/topics', validate(paramsWithId, 'params'), subjectController.getTopics);

/**
 * @swagger
 * /api/v1/subjects/{id}:
 *   put:
 *     summary: Update a subject
 *     tags: [Subjects]
 */
router.put('/:id', validate(paramsWithId, 'params'), validate(updateSubjectSchema), subjectController.update);

/**
 * @swagger
 * /api/v1/subjects/{id}:
 *   delete:
 *     summary: Delete a subject
 *     tags: [Subjects]
 */
router.delete('/:id', validate(paramsWithId, 'params'), subjectController.delete);

export default router;
