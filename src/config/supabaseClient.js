import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://eqcfuzijgifehvhcncwt.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxY2Z1emlqZ2lmZWh2aGNuY3d0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3MjQ0MzU0NjUsImV4cCI6MjA0MDAxMTQ2NX0.RkBCNEV3SKhUfPP8D9o-4fj-HG-ver8cyjeq58br_4A'; // Substitua pela chave pública do seu projeto

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  localStorage: AsyncStorage,
  detectSessionInUrl: false, 
  persistSession: true,
});
