// Demo mode works immediately in this browser. For shared multi-device shop data,
// create a Supabase project, enter its URL/key below, then set DEMO_MODE to false.
export const SHOP_NAME = 'Chandra Motor Works';
export const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY';
export const DEMO_MODE = true;
export const isSupabaseConfigured = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) &&
  !SUPABASE_URL.includes('YOUR-PROJECT') &&
  SUPABASE_ANON_KEY.length > 30 && !SUPABASE_ANON_KEY.includes('YOUR_');
