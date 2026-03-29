// load environment variables early
require('dotenv').config();

const { createClient } = require("@supabase/supabase-js");

// Supabase project URL & anon key come from environment
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

let supabase = null;

if (supabaseUrl && supabaseKey) {
    // Create Supabase client only when credentials are provided
    supabase = createClient(supabaseUrl, supabaseKey);
    console.log("✓ Supabase client created");
} else {
    console.warn("⚠️  Supabase credentials missing. Set SUPABASE_URL and SUPABASE_KEY in your .env file. Falling back to in-memory storage.");
}

module.exports = supabase;