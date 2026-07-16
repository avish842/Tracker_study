import { z } from 'zod';

export const googleAuthSchema = z.object({
  idToken: z.string().min(1, 'Firebase ID token is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().optional(),
});
