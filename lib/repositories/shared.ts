import { db } from '@/lib/db/drizzle';

export type DatabaseClient = typeof db;

export abstract class BaseRepository {
  constructor(protected readonly database: DatabaseClient = db) {}
}
