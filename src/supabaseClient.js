import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'PASTE_PROJECT_URL_HERE'
const supabaseKey = 'sb_publishable_s7nBwnEOntQWV-0ioib-6w_G8-j7yLR'
export const supabase = createClient(supabaseUrl, supabaseKey)