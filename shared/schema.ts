import { sql } from 'drizzle-orm';
import { relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  text,
  timestamp,
  varchar,
  serial,
  pgEnum,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (updated for email/password auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password").notNull(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").notNull().default("citizen"), // citizen or admin
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enums for report status and priority
export const reportStatusEnum = pgEnum('report_status', ['pending', 'verified', 'in_progress', 'completed', 'rejected']);
export const priorityEnum = pgEnum('priority', ['low', 'medium', 'high', 'urgent']);
export const damageTypeEnum = pgEnum('damage_type', ['pothole', 'asphalt_damage', 'shoulder_damage', 'missing_road_marks', 'other']);

// Reports table
export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  damageType: damageTypeEnum("damage_type").notNull(),
  imageUrl: text("image_url"),
  latitude: text("latitude").notNull(),
  longitude: text("longitude").notNull(),
  address: text("address").notNull(),
  status: reportStatusEnum("status").notNull().default("pending"),
  priority: priorityEnum("priority").default("medium"),
  userId: varchar("user_id").notNull().references(() => users.id),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  reports: many(reports),
}));

export const reportsRelations = relations(reports, ({ one }) => ({
  user: one(users, {
    fields: [reports.userId],
    references: [users.id],
  }),
}));

// Schemas for validation
export const insertReportSchema = createInsertSchema(reports).pick({
  title: true,
  description: true,
  damageType: true,
  imageUrl: true,
  latitude: true,
  longitude: true,
  address: true,
}).extend({
  imageUrl: z.string().nullable().optional(),
});

export const updateReportSchema = createInsertSchema(reports).pick({
  status: true,
  priority: true,
  adminNotes: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type UpdateReport = z.infer<typeof updateReportSchema>;
export type Report = typeof reports.$inferSelect;
export type ReportWithUser = Report & { user: User };
