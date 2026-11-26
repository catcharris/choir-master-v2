import { createClient } from '@supabase/supabase-js';

// Default to active Supabase project
let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://etvuozoidyzqkfqpwjlk.supabase.co';
let supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_hWM2FfrA1IRnaSZBER98YA_KHVxtzvc';

// Auto-heal if an old deleted project is configured
if (!supabaseUrl || supabaseUrl.includes('vhzxriifwdjoitmxwstm') || supabaseUrl.includes('placeholder')) {
    supabaseUrl = 'https://etvuozoidyzqkfqpwjlk.supabase.co';
    supabaseAnonKey = 'sb_publishable_hWM2FfrA1IRnaSZBER98YA_KHVxtzvc';
}

export const supabase = createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
        realtime: {
            params: {
                eventsPerSecond: 10, // Maximize throughput for 10Hz pitch data streaming
            },
        },
    }
);
