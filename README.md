# Attendance Management System - Setup Guide

## Prerequisites
- Node.js installed
- Supabase account (free at https://supabase.com)

## Installation Steps

### 1. Setup Supabase Database
1. Go to https://supabase.com and create a new project
2. In your Supabase dashboard, go to **SQL Editor**
3. Run this SQL to create the students table:

```sql
CREATE TABLE students (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR(255) NOT NULL,
  present INT DEFAULT 0,
  total INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Get Your Credentials
1. Go to **Settings → API** in your Supabase dashboard
2. Copy:
   - Project URL → `SUPABASE_URL`
   - anon public key → `SUPABASE_KEY`

### 3. Configure .env File
Edit the `.env` file in the project root and add your credentials:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your-anon-key-here
SUPABASE_TOKEN=your-service-role-key-here
```

### 4. Install Dependencies
```bash
npm install
```

### 5. Start the Server
```bash
npm start
```

The server will run on `http://localhost:5000`

### 6. Access the Application
Open your browser and go to: `http://localhost:5000/index.html`

**Login Credentials:**
- Username: `admin`
- Password: `1234`

## Features
- ✅ Add students to the database
- ✅ Mark attendance (Present/Absent)
- ✅ View attendance reports
- ✅ Search students by roll number
- ✅ All data synced with Supabase

## API Endpoints
- `POST /add-student` - Add a new student
- `GET /students` - Get all students
- `POST /mark-attendance/:id` - Mark attendance for a student

## Troubleshooting
- If you see "Error loading students" → Make sure server is running on port 5000
- If you see "Supabase connection error" → Check your .env credentials
- If students table doesn't exist → Run the SQL query in Supabase SQL Editor

## Notes
- The `.env` file is in `.gitignore` - never commit your credentials
- All student data is stored in Supabase cloud database
- Attendance data includes present count and total count for percentage calculation
