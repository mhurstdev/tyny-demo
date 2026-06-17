import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

async function main() {
	await migrate(db, { migrationsFolder: './migrations' });
	await pool.end();
	console.log('Migrations applied.');
}

main().catch((err) => {
	console.error('Migration failed:', err);
	process.exit(1);
});
