import type z from 'zod';

import type { commentSchema } from './schema';

export type CommentFormValues = z.infer<typeof commentSchema>;
