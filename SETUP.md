# Break Tracker - Setup Instructions

## Database Setup

Your application is now connected to Supabase! Follow these steps to complete the setup:

### 1. Create Database Tables

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy the contents of `supabase-schema.sql` from this project
5. Paste it into the SQL Editor
6. Click **Run** to execute the script

This will create:
- `workers` table - stores worker information
- `break_requests` table - tracks break requests and their status
- `break_history` table - stores completed break records

### 2. Enable Realtime (Important!)

The app uses real-time subscriptions for instant updates. To enable this:

1. In your Supabase dashboard, go to **Database** → **Replication**
2. Find these tables and toggle realtime **ON** for each:
   - `workers`
   - `break_requests`
   - `break_history`

### 3. Access Your Application

**Supervisor Dashboard (Main Page):**
- URL: Your Replit app URL (the one in the webview)
- Features:
  - Add workers to the system
  - Approve/deny break requests
  - Manage active breaks
  - View waiting queue
  - Export break history to Excel
  - Daily reset at 4 AM (automatic)

**Worker Portal:**
- URL: Your Replit app URL + `/worker`
- Features:
  - Workers log in with their name
  - Request breaks
  - See their queue position
  - Real-time break timer
  - View remaining break time (60 minutes per day)

## How It Works

1. **Workers** use the Worker Portal to request breaks
2. **Supervisors** receive instant notifications and can approve/deny requests
3. Approved workers are added to a waiting queue
4. Supervisors send workers on break (15 minutes each)
5. Break time is tracked and limited to 60 minutes per day
6. All data syncs in real-time across all devices

## Features

✅ Real-time updates using Supabase subscriptions
✅ Sound and browser notifications
✅ Queue management system
✅ Daily break time limits (60 minutes)
✅ Break history tracking
✅ Excel export functionality
✅ Automatic daily reset at 4 AM
✅ Pause/resume breaks
✅ Mobile-responsive design

## Testing

1. Open the Worker Portal in one browser window: `/worker`
2. Open the Supervisor Dashboard in another window: `/`
3. Add a worker in the Supervisor Dashboard
4. Log in as that worker in the Worker Portal
5. Request a break and watch it appear instantly on the Supervisor Dashboard
6. Approve the request and watch the queue update in real-time!

Enjoy your fully operational Break Tracker! 🎉
