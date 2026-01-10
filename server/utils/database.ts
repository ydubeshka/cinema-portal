import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from '../database/schema';

export const tables = schema;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('❌ ОШИБКА: DATABASE_URL не найден в process.env');
}

const sql = neon(databaseUrl!);
export const db = drizzle(sql, { schema });
