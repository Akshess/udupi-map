import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

export type AuthResult = { user: User | null; error: Error | null };

export async function getCurrentUser(): Promise<AuthResult> {
  const { data, error } = await createClient().auth.getUser();
  return { user: error ? null : data.user, error };
}
