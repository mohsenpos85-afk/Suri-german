import { createClient } from '@supabase/supabase-js';

const supabaseUrl  = import.meta.env.VITE_SURI2_SUPABASE_URL;
const supabaseAnon = import.meta.env.VITE_SURI2_SUPABASE_ANON_KEY;

// SURI 2.0 also runs without a backend (guest mode): no crash, nothing is sent anywhere.
export const backendReady = !!(supabaseUrl && supabaseAnon);

export const supabase = createClient(supabaseUrl || 'http://localhost:9', supabaseAnon || 'no-backend',
  backendReady ? undefined : { auth: { autoRefreshToken: false, detectSessionInUrl: false } });
