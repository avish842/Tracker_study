import { z } from 'zod';
import { objectIdSchema } from './commonValidator.js';

export const createSkillSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  category: objectIdSchema,
  proficiency: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).default('beginner'),
  targetProficiency: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).default('advanced'),
});

export const updateSkillSchema = createSkillSchema.partial();
