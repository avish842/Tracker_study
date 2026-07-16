import express from 'express';
import skillController from '../controllers/skillController.js';
import { validate } from '../middleware/validate.js';
import { createSkillSchema, updateSkillSchema } from '../validators/skillValidator.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/v1/skills:
 *   post:
 *     summary: Create a skill
 *     tags: [Skills]
 */
router.post('/', validate(createSkillSchema), skillController.create);

/**
 * @swagger
 * /api/v1/skills:
 *   get:
 *     summary: Get all skills
 *     tags: [Skills]
 */
router.get('/', validate(paginationSchema, 'query'), skillController.getAll);

/**
 * @swagger
 * /api/v1/skills/{id}:
 *   get:
 *     summary: Get skill by ID
 *     tags: [Skills]
 */
router.get('/:id', validate(paramsWithId, 'params'), skillController.getById);

/**
 * @swagger
 * /api/v1/skills/{id}:
 *   put:
 *     summary: Update a skill
 *     tags: [Skills]
 */
router.put('/:id', validate(paramsWithId, 'params'), validate(updateSkillSchema), skillController.update);

/**
 * @swagger
 * /api/v1/skills/{id}:
 *   delete:
 *     summary: Delete a skill
 *     tags: [Skills]
 */
router.delete('/:id', validate(paramsWithId, 'params'), skillController.delete);

export default router;
