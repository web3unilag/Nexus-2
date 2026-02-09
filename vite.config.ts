import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // PASTE YOUR REAL SUPABASE URL HERE
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify('https://YOUR_PROJECT_ID.supabase.co'),
    
    // PASTE YOUR REAL SUPABASE ANON KEY HERE
    'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify('YOUR_LONG_ANON_KEY')
  }
})