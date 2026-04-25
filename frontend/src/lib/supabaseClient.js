import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://srtifkjtgiloagsllqwj.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNydGlma2p0Z2lsb2Fnc2xscXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNjI3MDUsImV4cCI6MjA5MjYzODcwNX0.9knqrpm8Y_noQgr4DVwMo5ewF81Wl9vVhyZMAaQmvUI'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

export const getToken = () => {
  const session = supabase.auth.getSession()
  return session.then(({ data }) => data.session?.access_token)
}

export default supabase

