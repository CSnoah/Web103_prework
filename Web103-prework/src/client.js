import { createClient } from '@supabase/supabase-js';

const URL = 'https://pdbzzmxejicilsalowlv.supabase.co'
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBkYnp6bXhlamljaWxzYWxvd2x2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ2NzM5MTYsImV4cCI6MjA3MDI0OTkxNn0.4PN0rETaOO4E99BC1wl30ytR-hFZrhwVVooypefLaWY'

export const supabase = createClient(URL, KEY);
