"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "./config";

let browserClient: SupabaseClient | undefined;

export function createClient() {
  if (browserClient) return browserClient;
  const config = getSupabaseConfig();
  if (!config) throw new Error("Supabase is not configured. Set the public Supabase URL and key.");
  browserClient = createBrowserClient(config.url, config.key);
  return browserClient;
}
