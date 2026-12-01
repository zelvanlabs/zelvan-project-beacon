import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = "https://yhycienqysoorvxbwfbv.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_UzhBRnFSYeZbduMTQJDbsQ_1jrToJhX";

const isBrowser = typeof window !== "undefined";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: isBrowser, autoRefreshToken: isBrowser, detectSessionInUrl: isBrowser },
});

// Remember that this browser arrived through a password-reset link, so /reset-password can show its form.
if (typeof window !== "undefined") {
  supabase.auth.onAuthStateChange((event) => {
    if (event === "PASSWORD_RECOVERY") { try { sessionStorage.setItem("zl-recovery", "1"); } catch { /* ignore */ } }
  });
}

export type Service = "chatbot" | "website" | "webapp" | "other";
export type LeadStatus = "new" | "contacted" | "qualified" | "proposal" | "won" | "lost";

export interface Lead {
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  email: string;
  company: string | null;
  service: Service;
  budget: string | null;
  message: string;
  status: LeadStatus;
  notes: string | null;
  source: "form" | "brainstorm";
  phone: string | null;
  preferred_times: string | null;
  plan: Plan | null;
  session_id: string | null;
}

export interface Plan {
  title?: string;
  summary?: string;
  service?: Service;
  goals?: string[];
  audience?: string;
  features?: { name: string; note?: string; priority?: "core" | "next" | "later" }[];
  phases?: { name: string; items: string[] }[];
  integrations?: string[];
  risks?: string[];
  questions?: string[];
}

export interface Post {
  id: string;
  created_at: string;
  updated_at: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover_url: string | null;
  cover_alt: string;
  tags: string[];
  author: string;
  status: "draft" | "published";
  published_at: string | null;
  featured: boolean;
}

export interface Project {
  id: string;
  created_at: string;
  updated_at: string;
  title: string;
  slug: string;
  category: Service;
  summary: string | null;
  tags: string[] | null;
  url: string | null;
  cover_url: string | null;
  is_demo: boolean;
  published: boolean;
  sort_order: number;
  status: "ongoing" | "completed" | "paused";
  progress: number | null;
  details: string;
}
