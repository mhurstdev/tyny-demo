import { timestamp as pgTimestamp } from 'drizzle-orm/pg-core';

export const timestamp = (name: string) =>
	pgTimestamp(name, {
		mode: 'date',
		precision: 3,
		withTimezone: true,
	});

export const auditTimestamps = {
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedAt: timestamp('updated_at')
		.defaultNow()
		.notNull()
		.$onUpdate(() => new Date()),
};
