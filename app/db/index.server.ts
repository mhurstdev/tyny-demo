import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';

import * as schema from './schema/index.ts';

const client = new Pool({
	connectionString: process.env.DATABASE_URL,
	max: 5,
	idleTimeoutMillis: 10_000,
	connectionTimeoutMillis: 5000,
});

export const db = drizzle(client, { schema });
