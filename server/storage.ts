import { type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;

  constructor() {
    this.users = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      bio: insertUser.bio ?? null,
      profileImage: insertUser.profileImage ?? null,
      bannerImage: insertUser.bannerImage ?? null,
      location: insertUser.location ?? null,
      genres: insertUser.genres ?? null,
      mood: insertUser.mood ?? null,
      socialLinks: insertUser.socialLinks ?? null,
      subscriptionTier: insertUser.subscriptionTier ?? null,
      followers: insertUser.followers ?? 0,
      following: insertUser.following ?? 0,
      isLabelReady: insertUser.isLabelReady ?? false,
    };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
