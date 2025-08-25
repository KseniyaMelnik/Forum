import z from 'zod';

export const commentSchema = z.object({
  body: z
    .string()
    .min(1, 'Comment must be at least 1 character')
    .max(100, 'Comment must be at most 100 characters'),
});
