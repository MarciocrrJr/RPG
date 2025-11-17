const SUPABASE_URL = 'https://fryxxjfzhgtdqxhqzfgs.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZyeXh4amZ6aGd0ZHF4aHF6ZmdzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTI5NzMsImV4cCI6MjA3ODk4ODk3M30.wlKtrEACIRn97w1H4Bn0_KAbOpwPDyXIW7aQ8rcYnvg';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
let currentUser = null;