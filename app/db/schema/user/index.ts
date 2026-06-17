import { integer, pgTable, text } from 'drizzle-orm/pg-core';

import { auditTimestamps } from '~/db/utils/timestamps.ts';

export const userTable = pgTable('user', {
	id: integer('id').primaryKey().generatedAlwaysAsIdentity(),
	email: text('email').unique().notNull(),
	...auditTimestamps,
});
