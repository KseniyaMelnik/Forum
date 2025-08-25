import type z from 'zod';

import type { postSchema } from './schema';

export type PostFormData = z.infer<typeof postSchema>;
