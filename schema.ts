
import { sql } from 'drizzle-orm';
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  email: text('email').notNull().unique(),
  hashed_password: text('hashed_password').notNull(),
  created_at: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});

export const subscriptions = sqliteTable('subscriptions', {
  id: text('id').primaryKey(),
  user_id: text('user_id').notNull().references(() => users.id),
  product_id: text('product_id').notNull(),
  status: text('status').notNull(), // e.g., 'active', 'canceled'
  start_date: text('start_date').notNull(),
  end_date: text('end_date'),
  created_at: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});

export const purchases = sqliteTable('purchases', {
  id: text('id').primaryKey(),
  user_id: text('user_id').notNull().references(() => users.id),
  product_id: text('product_id').notNull(),
  price: integer('price').notNull(),
  purchase_date: text('purchase_date').notNull(),
  created_at: text('created_at').default(sql`CURRENT_TIMESTAMP`),
});
