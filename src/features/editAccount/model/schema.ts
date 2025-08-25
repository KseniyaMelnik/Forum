import { z } from 'zod';

export const editAccountSchema = z.object({
  firstName: z.string().min(1, 'Required firstname'),
  lastName: z.string().min(1, 'Required lastname'),
  email: z.email('Required email'),
  phone: z.string().min(5, 'Invalid phone'),
  address: z.object({
    country: z.string().min(1, 'Required country'),
    city: z.string().min(1, 'Required city'),
  }),
});
