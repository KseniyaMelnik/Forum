import type { signInSchema } from '@pages/signInPage/model/schema';
import type { z } from 'zod';

export type SignInForm = z.infer<typeof signInSchema>;
