import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'http://127.0.0.1:54321'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

let cachedClient: ReturnType<typeof createClient> | null = null

export async function getSupabase() {
  if (typeof window !== 'undefined') {
    return supabase
  }
  if (!cachedClient) {
    cachedClient = createClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        auth: {
          persistSession: false,
        },
      }
    )
  }
  return cachedClient
}
