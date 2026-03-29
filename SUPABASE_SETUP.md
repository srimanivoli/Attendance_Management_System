# Supabase Setup Guide

## Step 1: Create a Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in with your account
3. Click "New Project"
4. Fill in the project details:
   - Project name: `attendance_app`
   - Database password: Create a strong password
   - Region: Choose the closest region to you
5. Wait for the project to be created (2-3 minutes)

## Step 2: Create the Students Table
1. In your Supabase dashboard, go to the **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy and paste this SQL:

```sql
CREATE TABLE students (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  present INT DEFAULT 0,
  total INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

4. Click "Run" to create the table

## Step 3: Get Your Credentials
1. Go to **Settings** → **API** (in the left sidebar under "Configuration")
2. Copy these values:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** key → `SUPABASE_KEY`
   - **service_role secret** key → `SUPABASE_TOKEN` (optional, for admin operations)

## Step 4: Configure Environment Variables
1. Open the `.env` file in your project
2. Replace the placeholders with your actual Supabase credentials:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-anon-public-key-here
SUPABASE_TOKEN=your-service-role-key-here
```

## Step 5: Run Your Server
```bash
npm start
```

Your backend is now connected to Supabase!

## API Endpoints
- **POST** `/add-student` - Add a new student
  - Body: `{ "name": "John Doe" }`
  
- **GET** `/students` - Get all students
  
- **POST** `/mark-attendance/:id` - Mark attendance
  - Body: `{ "status": "present" }` or `{ "status": "absent" }`

## Troubleshooting
- If you get "Supabase connection error", check your `.env` file credentials
- Make sure your Supabase project has the `students` table created
- Verify that RLS (Row Level Security) policies allow public access if needed
