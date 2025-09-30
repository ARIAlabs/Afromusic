import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull(),
  bio: text("bio"),
  profileImage: text("profile_image"),
  bannerImage: text("banner_image"),
  location: text("location"),
  genres: text("genres").array(),
  mood: text("mood").array(),
  socialLinks: jsonb("social_links"),
  subscriptionTier: text("subscription_tier"),
  followers: integer("followers").default(0),
  following: integer("following").default(0),
  isLabelReady: boolean("is_label_ready").default(false),
});

export const tracks = pgTable("tracks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  artistId: varchar("artist_id").notNull(),
  title: text("title").notNull(),
  audioUrl: text("audio_url").notNull(),
  genre: text("genre").notNull(),
  subGenre: text("sub_genre"),
  mood: text("mood").array(),
  tempo: integer("tempo"),
  visualTheme: text("visual_theme"),
  plays: integer("plays").default(0),
  likes: integer("likes").default(0),
  tips: integer("tips").default(0),
  isLocked: boolean("is_locked").default(false),
});

export const producers = pgTable("producers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  specialty: text("specialty").array(),
  priceRange: text("price_range"),
  rating: integer("rating").default(0),
  reviewCount: integer("review_count").default(0),
  availability: boolean("availability").default(true),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertTrackSchema = createInsertSchema(tracks).omit({
  id: true,
  plays: true,
  likes: true,
  tips: true,
});

export const insertProducerSchema = createInsertSchema(producers).omit({
  id: true,
  rating: true,
  reviewCount: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTrack = z.infer<typeof insertTrackSchema>;
export type Track = typeof tracks.$inferSelect;
export type InsertProducer = z.infer<typeof insertProducerSchema>;
export type Producer = typeof producers.$inferSelect;
