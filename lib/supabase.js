import { createClient } from '@supabase/supabase-js'

// Your Supabase configuration
const supabaseUrl = 'https://umqsxxxksgghzuvrzwmh.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtcXN4eHhrc2dnaHp1dnJ6d21oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDUzNTQ1OTgsImV4cCI6MjA2MDkzMDU5OH0.DKLl3DioVbJOgGYZ56melzL0wT-6Vpks0blc7hGK9Zk'

// Initialize the Supabase client
const supabase = createClient(supabaseUrl, supabaseAnonKey)

export { supabase } 