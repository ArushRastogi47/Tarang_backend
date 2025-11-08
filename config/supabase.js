import { createClient } from '@supabase/supabase-js';

/**
 * Initialize Supabase client for authentication
 */
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

/**
 * Verify Supabase JWT token
 * @param {string} token - JWT token from Authorization header
 * @returns {Promise<{user: object | null, error: Error | null}>}
 */
export const verifySupabaseToken = async (token) => {
  try {
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error) {
      return { user: null, error };
    }
    
    return { user, error: null };
  } catch (error) {
    return { user: null, error };
  }
};

