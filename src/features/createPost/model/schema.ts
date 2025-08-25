import z from 'zod';

const splitTags = (value: string) =>
  value
    .split(',')
    .map((t) => t.trim())
    .filter((t) => t.length > 0);

export const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(40, 'Title must be at most 40 characters'),
  body: z
    .string()
    .min(1, 'Post text is required')
    .max(512, 'Post text must be at most 512 characters'),
  tags: z
    .string()
    .transform((val) => val)
    .refine((val) => splitTags(val).length >= 1, {
      message: 'Add at least 1 tag',
    })
    .refine((val) => splitTags(val).length <= 5, {
      message: 'You can add up to 5 tags',
    })
    .refine((val) => splitTags(val).every((t) => t.length <= 20), {
      message: 'Each tag must be at most 20 characters',
    }),
});
