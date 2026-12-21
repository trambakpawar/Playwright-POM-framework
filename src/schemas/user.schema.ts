import { z } from 'zod';

export const userSchema = z
  .object({
    id: z.number(),
    name: z.string(),
    username: z.string(),
    email: z.string().email(),
    address: z
      .object({
        street: z.string(),
        suite: z.string(),
        city: z.string(),
        zipcode: z.string(),
      })
      .passthrough(),
    phone: z.string(),
    website: z.string(),
    company: z
      .object({
        name: z.string(),
      })
      .passthrough(),
  })
  .passthrough();

export type User = z.infer<typeof userSchema>;
