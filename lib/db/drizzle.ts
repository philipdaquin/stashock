import { drizzle, type PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import dotenv from 'dotenv';

dotenv.config();

const postgresUrl = process.env.POSTGRES_URL;

export const client = postgresUrl ? postgres(postgresUrl) : null;

const missingDbEnvError = new Error(
  'POSTGRES_URL environment variable is not set'
);

type Database = PostgresJsDatabase<typeof schema>;

export const db = client
  ? drizzle(client, { schema })
  : (new Proxy(
      {},
      {
        get() {
          throw missingDbEnvError;
        }
      }
    ) as Database);
