import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ryqckxunestybshjkneo.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5cWNreHVuZXN0eWJzaGprbmVvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5ODM1NjQsImV4cCI6MjA5MzU1OTU2NH0.9Efwzi_uB_clCWBgj56u8up7uuqYc_46p2ACkFYK7wc'

export const supabase = createClient(supabaseUrl, supabaseKey)