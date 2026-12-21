
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  UI_BASE_URL: z.string().url(),
  API_BASE_URL: z.string().url(),
  TEST_ENV: z.enum(['dev', 'qa', 'staging', 'prod']).default('qa'),
  TEST_USERNAME: z.string().optional(),
  TEST_PASSWORD: z.string().optional(),
  HEADLESS: z.enum(['true', 'false']).default('true')
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration:\n${parsed.error.message}`
  );
}

export const environment = {
  ...parsed.data,
  headless: parsed.data.HEADLESS === 'true'
};
