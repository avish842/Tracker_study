import { z } from 'zod';
import { objectIdSchema } from './commonValidator.js';

export const createSubjectSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  category: objectIdSchema,
  estimatedHours: z.number().min(0).default(0),
  deadline: z.string().datetime().optional(),
  status: z.enum(['not-started', 'in-progress', 'completed', 'on-hold']).default('not-started'),
});

export const updateSubjectSchema = createSubjectSchema.partial();
