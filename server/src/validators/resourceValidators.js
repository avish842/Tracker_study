import { z } from 'zod';
import { objectIdSchema } from './commonValidator.js';

export const startSessionSchema = z.object({
  subject: objectIdSchema,
  topic: objectIdSchema.optional(),
  type: z.enum(['study', 'revision', 'practice']).default('study'),
  notes: z.string().max(2000).optional(),
});

export const endSessionSchema = z.object({
  notes: z.string().max(2000).optional(),
});

export const createNoteSchema = z.object({
  title: z.string().min(1).max(300),
  content: z.string().default(''),
  subject: objectIdSchema.optional(),
  topic: objectIdSchema.optional(),
  tags: z.array(z.string().max(50)).max(20).default([]),
  isPinned: z.boolean().default(false),
  isFavorite: z.boolean().default(false),
});

export const updateNoteSchema = createNoteSchema.partial();

export const createGoalSchema = z.object({
  title: z.string().min(1).max(300),
  description: z.string().max(1000).optional(),
  type: z.enum(['daily', 'weekly', 'monthly', 'custom']).default('weekly'),
  target: z.number().min(1),
  unit: z.enum(['hours', 'topics', 'sessions', 'pages', 'problems']).default('hours'),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  category: objectIdSchema.optional(),
});

export const updateGoalSchema = createGoalSchema.partial();

export const reviewRevisionSchema = z.object({
  quality: z.number().int().min(0).max(5),
});

export const createReminderSchema = z.object({
  title: z.string().min(1).max(200),
  message: z.string().max(1000).optional(),
  scheduledAt: z.string().datetime(),
  type: z.enum(['revision', 'deadline', 'custom']).default('custom'),
  relatedModel: z.string().optional(),
  relatedId: objectIdSchema.optional(),
});

export const updateReminderSchema = createReminderSchema.partial();

export const createResourceSchema = z.object({
  title: z.string().min(1).max(300),
  url: z.string().url(),
  type: z.enum(['video', 'article', 'book', 'course', 'documentation', 'other']).default('article'),
  description: z.string().max(1000).optional(),
  subject: objectIdSchema.optional(),
  topic: objectIdSchema.optional(),
  tags: z.array(z.string().max(50)).max(20).default([]),
});

export const updateResourceSchema = createResourceSchema.partial();
