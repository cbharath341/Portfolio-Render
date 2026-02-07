import { type User, type InsertUser } from "@shared/schema";
import { createClient } from "@supabase/supabase-js";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

class SupabaseStorage implements IStorage {
  private supabase;

  constructor() {
    const url = process.env.VITE_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

    if (!url || !key) {
      throw new Error("Missing Supabase credentials");
    }

    this.supabase = createClient(url, key);
  }

  async getUser(id: string): Promise<User | undefined> {
    const { data } = await this.supabase
      .from("users")
      .select()
      .eq("id", id)
      .maybeSingle();
    return data as User | undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const { data } = await this.supabase
      .from("users")
      .select()
      .eq("username", username)
      .maybeSingle();
    return data as User | undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const { data, error } = await this.supabase
      .from("users")
      .insert([insertUser])
      .select()
      .single();

    if (error) throw error;
    return data as User;
  }
}

export const storage = new SupabaseStorage();
