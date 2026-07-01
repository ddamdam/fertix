import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  getSupabasePublicKey,
  getSupabaseSecretKey,
  isSupabaseConfigured,
} from "./env";

let browserClient: SupabaseClient | null = null;

export { isSupabaseConfigured };

export function createBrowserClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;

  const key = getSupabasePublicKey();
  if (!key) return null;

  if (!browserClient) {
    browserClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key);
  }

  return browserClient;
}

export function createServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;

  const key = getSupabaseSecretKey() || getSupabasePublicKey();
  if (!key) return null;

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key);
}
