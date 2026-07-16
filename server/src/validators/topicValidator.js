import { z } from 'zod';
import { objectIdSchema } from './commonValidator.js';

export const createTopicSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  subject: objectIdSchema,
  parent: objectIdSchema.optional().nullable(),
  order: z.number().int().min(0).default(0),
  status: z.enum(['not-started', 'in-progress', 'completed', 'revision']).default('not-started'),
  estimatedMinutes: z.number().min(0).default(0),
  deadline: z.string().datetime().optional(),
});

export const updateTopicSchema = createTopicSchema.partial();

export const createSubtopicSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  topic: objectIdSchema,
  order: z.number().int().min(0).default(0),
  status: z.enum(['not-started', 'in-progress', 'completed']).default('not-started'),
});

export const updateSubtopicSchema = createSubtopicSchema.partial();
