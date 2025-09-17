import {
  users,
  reports,
  type User,
  type UpsertUser,
  type Report,
  type ReportWithUser,
  type InsertReport,
  type UpdateReport,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import { sanitizeUser } from "./emailAuth";

export interface IStorage {
  // User operations (updated for email/password auth)
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Omit<UpsertUser, 'id'>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Report operations
  createReport(report: InsertReport & { userId: string }): Promise<Report>;
  getReports(): Promise<ReportWithUser[]>;
  getReportsByUser(userId: string): Promise<Report[]>;
  getReport(id: number): Promise<ReportWithUser | undefined>;
  updateReport(id: number, updates: UpdateReport): Promise<Report>;
  deleteReport(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations (updated for email/password auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: Omit<UpsertUser, 'id'>): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Report operations
  async createReport(report: InsertReport & { userId: string }): Promise<Report> {
    const [newReport] = await db
      .insert(reports)
      .values(report)
      .returning();
    return newReport;
  }

  async getReports(): Promise<ReportWithUser[]> {
    return await db
      .select()
      .from(reports)
      .innerJoin(users, eq(reports.userId, users.id))
      .orderBy(desc(reports.createdAt))
      .then(results => 
        results.map(result => ({
          ...result.reports,
          user: sanitizeUser(result.users) as Omit<User, 'password'>,
        }))
      );
  }

  async getReportsByUser(userId: string): Promise<Report[]> {
    return await db
      .select()
      .from(reports)
      .where(eq(reports.userId, userId))
      .orderBy(desc(reports.createdAt));
  }

  async getReport(id: number): Promise<ReportWithUser | undefined> {
    const results = await db
      .select()
      .from(reports)
      .innerJoin(users, eq(reports.userId, users.id))
      .where(eq(reports.id, id));
    
    if (results.length === 0) return undefined;
    
    const result = results[0];
    return {
      ...result.reports,
      user: sanitizeUser(result.users) as Omit<User, 'password'>,
    };
  }

  async updateReport(id: number, updates: UpdateReport): Promise<Report> {
    const [updatedReport] = await db
      .update(reports)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(reports.id, id))
      .returning();
    return updatedReport;
  }

  async deleteReport(id: number): Promise<void> {
    await db.delete(reports).where(eq(reports.id, id));
  }
}

export const storage = new DatabaseStorage();
