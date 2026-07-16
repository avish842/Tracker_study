import express from 'express';
import categoryController from '../controllers/categoryController.js';
import { validate } from '../middleware/validate.js';
import { createCategorySchema, updateCategorySchema } from '../validators/categoryValidator.js';
import { paramsWithId, paginationSchema } from '../validators/commonValidator.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/v1/categories:
 *   post:
 *     summary: Create a category
 *     tags: [Categories]
 */
router.post('/', validate(createCategorySchema), categoryController.create);

/**
 * @swagger
 * /api/v1/categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 */
router.get('/', validate(paginationSchema, 'query'), categoryController.getAll);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   get:
 *     summary: Get category by ID
 *     tags: [Categories]
 */
router.get('/:id', validate(paramsWithId, 'params'), categoryController.getById);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   put:
 *     summary: Update a category
 *     tags: [Categories]
 */
router.put('/:id', validate(paramsWithId, 'params'), validate(updateCategorySchema), categoryController.update);

/**
 * @swagger
 * /api/v1/categories/{id}:
 *   delete:
 *     summary: Delete a category
 *     tags: [Categories]
 */
router.delete('/:id', validate(paramsWithId, 'params'), categoryController.delete);

export default router;
