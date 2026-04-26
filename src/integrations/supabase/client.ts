import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://fddxgpvkgomwgriyhfvk.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_-LKxqbXai8BBijMm19CB1A_QfbN8uhB';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
});