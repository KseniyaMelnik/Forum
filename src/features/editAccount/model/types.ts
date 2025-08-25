import type { z } from 'zod';

import type { editAccountSchema } from './schema';

export type EditAccountFormValues = z.infer<typeof editAccountSchema>;
