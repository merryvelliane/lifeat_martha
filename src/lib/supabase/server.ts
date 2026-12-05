import { createClient, SupabaseClient } from "@supabase/supabase-js";

let cachedClient: SupabaseClient | null = null;

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
      !process.env.SUPABASE_URL.includes("your-project")
  );
}

export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_SERVICE_ROLE_KEY as string,
      {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );
  }
  return cachedClient;
}

/**
 * Fallback penyimpanan lokal in-memory untuk pengujian lokal
 * sebelum kredensial Supabase diisi di .env.local.
 */
export interface LocalMockDb {
  leads: Record<string, unknown>[];
  newsletter_subscribers: Record<string, unknown>[];
  consent_logs: Record<string, unknown>[];
  anonymous_simulations: Record<string, unknown>[];
}

const globalForMock = globalThis as unknown as { __kprLocalDb?: LocalMockDb };

export function getLocalMockDb(): LocalMockDb {
  if (!globalForMock.__kprLocalDb) {
    globalForMock.__kprLocalDb = {
      leads: [],
      newsletter_subscribers: [],
      consent_logs: [],
      anonymous_simulations: [],
    };
  }
  return globalForMock.__kprLocalDb;
}
