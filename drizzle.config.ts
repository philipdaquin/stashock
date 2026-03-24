import type { Config } from 'drizzle-kit';

import 'dotenv/config';
import { Env } from './config/config';

export default {
  schema: './lib/db/schema.ts',
  out: './lib/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: Env.requireDatabaseUrl(undefined, 'drizzle-kit'),
  },
} satisfies Config;






// NEEDED FOR LOCAL AND PRODUCTION ENVIRONMENTS, DO NOT DELETE
// import { Config } from "drizzle-kit";
// // import "dotenv/config";
// // import  { APP_ENV } from "./config/config";
// import { defineConfig } from 'drizzle-kit'
// // import {pool} from './config/drizzle'

// let config = process.env

// export enum APP_ENV { 
//     PROD = "prod",
//     DEV = "dev",
//     STAGE = "staging"
// }
// const databaseConfig: Config = config.APP_ENV === APP_ENV.PROD ? 
// {
//     schema: "./config/schema.ts",
//     out: "./drizzle",
//     dialect: "postgresql",
//     strict: true,
//     schemaFilter: ['public'],
//     verbose: true,
//     dbCredentials: {
//       url: config.POSTGRES_URL_PROD as string,
//       ssl: true
//     }
//   }
//   : {
//     schema: "./config/schema.ts",
//     out: "./drizzle",
//     // driver: "pg",
//     strict: true,
//     dialect: "postgresql",
//     verbose: true,
//     schemaFilter: ['public'],
//     dbCredentials: {
//       host: config.POSTGRES_HOST as string,
//       port: parseInt(config.POSTGRES_PORT as string),
//       user: config.POSTGRES_USER as string,
//       password: config.POSTGRES_PASSWORD as string,
//       database: config.POSTGRES_DATABASE as string,
//       url: config.POSTGRES_URL_DEV as string,
//       ssl: false

//     },
// };

// // export default databaseConfig;
// export default defineConfig(databaseConfig)
