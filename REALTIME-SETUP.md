# Real-Time Setup Guide

## 🎯 Good News!

**Your application ALREADY has real-time functionality built in!** When a worker requests a break, it will appear instantly on the supervisor dashboard without refreshing. When approved, the worker portal updates immediately. This is all implemented using Supabase WebSocket subscriptions.

## How Real-Time Works

### Supervisor Dashboard (`/`)
Listens for changes to:
- **Workers table** - Updates when workers are added/removed
- **Break requests table** - Shows new requests INSTANTLY with sound notification
- **Break history table** - Updates break statistics in real-time

**Code Location**: `app/page.tsx` lines 83-140

### Worker Portal (`/worker`)
Listens for changes to:
- **Break requests** (filtered by worker ID) - Gets notified when request is approved/denied
- **Break history** - Updates remaining time when breaks are completed
- **Queue position** - Updates position in waiting queue automatically

**Code Location**: `app/worker/page.tsx` lines 72-177

## Activating Real-Time (2 Steps)

### Step 1: Create Database Tables

1. Go to your Supabase project dashboard
2. Click **SQL Editor** in the sidebar
3. Open the `supabase-schema.sql` file from this project
4. Copy all the SQL code
5. Paste into Supabase SQL Editor
6. Click **Run**

This creates:
- `workers` table
- `break_requests` table
- `break_history` table
- Indexes for performance
- Row-level security policies
- **Real-time publication configuration**

### Step 2: Enable Real-Time Replication

This is the **critical step** for real-time to work!

1. In Supabase dashboard, go to **Database** → **Replication**
2. Scroll to "Tables" section
3. Find these three tables and toggle **ON** for each:
   - ✅ `workers`
   - ✅ `break_requests` 
   - ✅ `break_history`

**Why this matters**: Supabase doesn't enable real-time by default. You must manually activate it per table.

## Testing Real-Time

Once both steps are complete:

### Test 1: Break Request Flow

1. **Open Supervisor Dashboard** in browser tab 1:
   ```
   https://your-app-url/
   ```

2. **Open Worker Portal** in browser tab 2:
   ```
   https://your-app-url/worker
   ```

3. **Add a worker** in Supervisor Dashboard:
   - Click "Add Worker" button
   - Enter name (e.g., "John")
   - Submit

4. **Login as worker** in Worker Portal:
   - Enter "John"
   - Click Continue

5. **Request a break**:
   - Click "Request Break" in Worker Portal
   - **Watch the Supervisor Dashboard** - you should hear a sound and see the request appear INSTANTLY (no refresh!)

6. **Approve the request**:
   - Click ✓ in Supervisor Dashboard
   - **Watch the Worker Portal** - it should immediately show "In Waiting Queue" (no refresh!)

### Test 2: Break Status Updates

1. In Supervisor Dashboard, click "Send to Break"
2. **Worker Portal should INSTANTLY update** showing:
   - "You're on Break!" message
   - Live countdown timer (15:00)
   - No page refresh needed!

## What You'll See

### When Real-Time is Working:

✅ **Supervisor Dashboard**:
- Sound "ding" when new request comes in
- Toast notification: "New break request from [Worker Name]"
- Request appears in the list instantly
- "Live" badge shows green dot in header

✅ **Worker Portal**:
- Instant status changes from "Request Pending" → "In Waiting Queue" → "On Break"
- Queue position updates automatically
- Sound alerts for status changes
- "Live" badge shows connection status

### When Real-Time is NOT Working:

❌ No sound notifications
❌ No "Live" badge in header
❌ Need to refresh page to see updates
❌ Browser console shows WebSocket errors

**Fix**: Make sure you enabled real-time replication in Step 2 above!

## Real-Time Architecture

```
┌─────────────┐                    ┌──────────────┐
│   Worker    │                    │  Supervisor  │
│   Portal    │                    │  Dashboard   │
└──────┬──────┘                    └──────┬───────┘
       │                                  │
       │  Request Break                   │
       │  (INSERT into DB)                │
       │                                  │
       └──────────►┌─────────────┐◄───────┘
                   │  Supabase   │
                   │  Database   │
                   │             │
                   │ WebSocket   │
                   │ Subscriptions│
                   └──────┬──────┘
                          │
          ┌───────────────┴───────────────┐
          │                               │
    Notify Worker                   Notify Supervisor
    "Approved!"                     "New Request!"
    (no refresh)                    (no refresh)
```

## Advanced: How It Works

### 1. WebSocket Connections
When either portal loads, it creates persistent WebSocket connections to Supabase:

```javascript
const channel = supabase
  .channel('break_requests_changes')
  .on('postgres_changes', {
    event: '*',
    schema: 'public', 
    table: 'break_requests'
  }, (payload) => {
    // Handle real-time update
    if (payload.eventType === 'INSERT') {
      playSound()
      showNotification()
      reloadData()
    }
  })
  .subscribe()
```

### 2. Event Types Handled
- `INSERT` - New break request created
- `UPDATE` - Request status changed (pending → approved → on_break → completed)
- `DELETE` - Request removed

### 3. Optimistic Updates
The app shows changes immediately in the UI, then confirms with database:
- Faster perceived performance
- Rolls back if database update fails
- Users see instant feedback

## Troubleshooting

### "No updates appearing"
→ Check that real-time replication is enabled for all 3 tables

### "WebSocket connection failed"
→ Verify environment variables are set correctly
→ Check Supabase project is active (not paused)

### "Sound not playing"
→ Browser may block audio on first load
→ Click anywhere on the page first, then test

### "Live badge not showing"
→ Real-time connection failed
→ Check browser console for errors
→ Verify table replication is enabled

## Next Steps

1. ✅ Run database schema (Step 1)
2. ✅ Enable replication (Step 2)
3. ✅ Test with two browser tabs
4. ✅ Deploy to Netlify (see DEPLOY.md)

Your real-time break management system is ready to go! 🚀
