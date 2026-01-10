import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import { faker } from '@faker-js/faker';
import * as dotenv from 'dotenv';

import { movies } from '../server/database/schema';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('Database URL is not defined in .env file!');
}

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

async function main() {
  console.log('\x1b[32m%s\x1b[0m', 'Generating data for database...');

  const data: (typeof movies.$inferInsert)[] = [];

  for (let i = 0; i < 150; i++) {
    data.push({
      title: faker.book.title(),
      description: faker.lorem.sentence({ min: 10, max: 20 }),
      releaseYear: faker.number.int({ min: 1980, max: 2025 }),
    });
  }

  try {
    console.log('Filling database with data...');
    await db.insert(movies).values(data);
    console.log('\x1b[32m%s\x1b[0m', '✅ Database filled with data successfully!');
  } catch (e) {
    console.error('❌ Error while filling database', e);
  } finally {
    process.exit(0);
  }
}

main();
