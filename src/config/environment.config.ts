import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const envSchema = z.object({
  UI_BASE_URL: z
    .string()
    .url()
    .default(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    ),
  API_BASE_URL: z
    .string()
    .url()
    .default('https://jsonplaceholder.typicode.com'),
  TEST_ENV: z.enum(['dev', 'qa', 'staging', 'prod']).default('qa'),
  TEST_USERNAME: z.string().optional(),
  TEST_PASSWORD: z.string().optional(),
  API_TOKEN: z.string().optional(),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info'),
  HEADLESS: z.enum(['true', 'false']).default('true'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(
    `Invalid environment configuration:\n${parsed.error.message}`,
  );
}

export const environment = {
  ...parsed.data,
  headless: parsed.data.HEADLESS === 'true',
};
