import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export function assertSupabaseEnv() {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Missing Supabase env vars. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }
}

// Browser/client usage (auth, public data fetching).
export function getSupabaseBrowserClient() {
  assertSupabaseEnv();
  return createClient(supabaseUrl, supabaseAnonKey);
}

// Server/admin usage (API routes). Uses service role if provided.
export function getSupabaseAdminClient() {
  assertSupabaseEnv();
  const key = supabaseServiceRoleKey || supabaseAnonKey;
  return createClient(supabaseUrl, key);
}
