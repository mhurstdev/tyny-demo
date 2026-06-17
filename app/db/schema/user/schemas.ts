import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import * as z from 'zod';

import { userTable } from './index.ts';

export const userRowSchema = createSelectSchema(userTable);
export type TUserRow = z.infer<typeof userRowSchema>;

export const userSchema = createSelectSchema(userTable).omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});
export type TUser = z.infer<typeof userSchema>;
export const insertUserSchema = createInsertSchema(userTable).omit({
	createdAt: true,
	updatedAt: true,
});
export type TInsertUser = z.infer<typeof insertUserSchema>;
