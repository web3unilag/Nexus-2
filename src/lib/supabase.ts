import { createClient } from '@supabase/supabase-js';

// --- REPLACE THESE STRINGS WITH YOUR REAL KEYS FROM SUPABASE ---
// 1. Go to Supabase -> Settings -> API -> Project URL
const supabaseUrl = 'https://wbkwjiyqqwofunveldsw.supabase.co'; 

// 2. Go to Supabase -> Settings -> API -> anon public key
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6India3dqaXlxcXdvZnVudmVsZHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAzOTY4OTYsImV4cCI6MjA4NTk3Mjg5Nn0.WqKnbhuKPhudcjjm2xk8Hz62DtsQlLIatvFTFUPY-Rs';

if (supabaseUrl.includes('YOUR_PROJECT_ID')) {
  console.error("⚠️ YOU FORGOT TO PASTE YOUR REAL KEYS IN src/lib/supabase.ts");
}

export const supabase = createClient(supabaseUrl, supabaseKey);