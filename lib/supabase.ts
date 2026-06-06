import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Log to terminal to verify (this will show in VS Code terminal, not browser)
if (!supabaseUrl || !supabaseAnonKey) {
  console.log("❌ ENV ERROR: Supabase URL or Key is missing!");
  console.log("URL:", supabaseUrl);
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co', 
  supabaseAnonKey || 'placeholder'
);