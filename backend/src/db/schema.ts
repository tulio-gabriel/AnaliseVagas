import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

export const preferences = pgTable('preferences', {
  id: integer('id').primaryKey().default(1), // registro único por enquanto
  stacks: text('stacks').array().notNull().default([]), 
  level: text('level').notNull().default('Junior'),
  minScore: integer('min_score').notNull().default(8),
  remoteOnly: boolean('remote_only').notNull().default(true),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const jobs = pgTable('jobs', {
  id: serial('id').primaryKey(),
  externalId: text('external_id').notNull().unique(), 
  title: text('title').notNull(),
  url: text('url').notNull(),
  score: integer('score').notNull(), 
  level: text('level'),
  technologies: text('technologies').array().notNull().default([]),
  summary: text('summary').notNull(),
  reason: text('reason').notNull(),
  notified: boolean('notified').notNull().default(false), 
  createdAt: timestamp('created_at').defaultNow().notNull(),
});