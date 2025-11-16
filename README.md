# Break Tracker - Real-Time Worker Break Management System

A modern, real-time break management system built with Next.js and Supabase that helps supervisors manage worker breaks efficiently with live updates, queue management, and comprehensive tracking.

## Features

### Supervisor Dashboard
- **Real-time monitoring** of all workers and break requests
- **Instant notifications** with sound alerts when workers request breaks
- **Queue management** system for organizing break requests
- **Break approval/denial** workflow
- **Active break tracking** with live timers
- **Daily break limits** enforcement (60 minutes per worker)
- **Excel export** functionality for break history
- **Automatic daily reset** at 4 AM
- **Manual reset** option for testing or special circumstances

### Worker Portal
- **Simple login** with worker name
- **One-click break requests**
- **Real-time queue position** updates
- **Live break timer** when on break
- **Break time remaining** display
- **Browser notifications** for status updates
- **Sound alerts** for important events
- **Break history** view

## Tech Stack

- **Frontend**: Next.js 16 with React 19
- **UI Components**: Radix UI + Tailwind CSS
- **Database**: Supabase (PostgreSQL with real-time subscriptions)
- **Real-time**: Supabase WebSocket subscriptions
- **Styling**: Tailwind CSS with custom animations
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

## Quick Start

### 1. Database Setup

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Create a new query and paste the contents of `supabase-schema.sql`
4. Click **Run** to create all tables and policies

### 2. Enable Real-time

1. In Supabase dashboard, go to **Database** → **Replication**
2. Enable real-time for these tables:
   - `workers`
   - `break_requests`
   - `break_history`

### 3. Access the Application

The app is now running and accessible at your Replit URL:

- **Supervisor Dashboard**: `https://your-replit-url.replit.dev/`
- **Worker Portal**: `https://your-replit-url.replit.dev/worker`

## How to Use

### For Supervisors

1. **Add Workers**:
   - Click "Add Worker" button
   - Enter worker name
   - Workers are now in the system

2. **Manage Break Requests**:
   - New requests appear with sound notification
   - Click ✓ to approve or ✗ to deny
   - Approved workers enter the waiting queue

3. **Send Workers on Break**:
   - Click "Send to Break" when ready
   - Monitor active breaks with live timer
   - Click "End Break" when worker returns

4. **View Reports**:
   - Click "Export Report" for Excel download
   - Includes all break history with timestamps

5. **Reset System**:
   - Automatic reset at 4 AM daily
   - Manual reset available via settings menu

### For Workers

1. **Login**:
   - Enter your name on the Worker Portal
   - System finds your profile

2. **Request Break**:
   - Click "Request Break" button
   - Wait for supervisor approval
   - You'll see your queue position

3. **Take Break**:
   - Get notified when break starts
   - See countdown timer (15 minutes)
   - Return when timer ends

4. **Track Time**:
   - View breaks taken today
   - See remaining time (60 min total)
   - Check break history

## Database Schema

### workers
- `id` (UUID) - Primary key
- `name` (TEXT) - Worker name
- `created_at` (TIMESTAMP) - Account creation
- `last_reset_date` (DATE) - Last daily reset

### break_requests
- `id` (UUID) - Primary key
- `worker_id` (UUID) - Foreign key to workers
- `status` (TEXT) - pending, approved, on_break, completed
- `requested_at` (TIMESTAMP) - Request time
- `approved_at` (TIMESTAMP) - Approval time
- `started_at` (TIMESTAMP) - Break start
- `ended_at` (TIMESTAMP) - Break end
- `is_paused` (BOOLEAN) - Pause state
- `elapsed_seconds` (INTEGER) - Time elapsed
- `remaining_seconds` (INTEGER) - Time remaining

### break_history
- `id` (UUID) - Primary key
- `worker_id` (UUID) - Foreign key to workers
- `started_at` (TIMESTAMP) - Break start
- `ended_at` (TIMESTAMP) - Break end
- `duration_minutes` (INTEGER) - Break duration
- `created_at` (TIMESTAMP) - Record creation

## Environment Variables

Required environment variables (already configured in Replit Secrets):

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Development

The application is configured to run on port 5000 for Replit compatibility.

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm start      # Start production server
```

## Features in Detail

### Real-time Synchronization
- Uses Supabase real-time subscriptions
- Instant updates across all connected devices
- WebSocket connections for low latency
- Automatic reconnection on network issues

### Break Management Rules
- 15 minutes per break session
- 60 minutes total per day per worker
- Maximum 3 workers on break simultaneously
- FIFO queue for fairness
- Pause/resume capability

### Notifications
- Browser notifications (requires permission)
- Sound alerts for important events
- Visual toasts for confirmations
- Real-time status badges

### Daily Reset
- Automatic at 4 AM server time
- Clears all active breaks
- Resets daily time limits
- Deletes break history
- Manual reset option available

## Troubleshooting

### Workers not appearing
- Check Supabase connection
- Verify environment variables are set
- Check browser console for errors

### Real-time not working
- Ensure real-time is enabled in Supabase
- Check WebSocket connection status
- Look for "Live" badge in UI

### Break requests not showing
- Verify database tables exist
- Check RLS policies are enabled
- Ensure worker exists in database

## Security

- Row Level Security (RLS) enabled
- Public access policies for demo
- Supabase authentication ready
- Environment variables for secrets

## License

This project is built for internal use. Modify as needed for your organization.

## Support

For issues or questions, check the SETUP.md file or review the Supabase documentation.