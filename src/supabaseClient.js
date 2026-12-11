import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://tobxctigtjilxoswaucd.supabase.co'
const supabaseKey = 'sb_publishable_s7nBwnEOntQWV-0ioib-6w_G8-j7yLR'
export const supabase = createClient(supabaseUrl, supabaseKey)