-- Break Tracker Database Schema
-- Run this in your Supabase SQL Editor to create the necessary tables

-- 1. Workers table
CREATE TABLE IF NOT EXISTS workers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  last_reset_date DATE
);

-- 2. Break requests table
CREATE TABLE IF NOT EXISTS break_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'on_break', 'completed')),
  requested_at TIMESTAMPTZ DEFAULT NOW(),
  approved_at TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  is_paused BOOLEAN DEFAULT FALSE,
  elapsed_seconds INTEGER DEFAULT 0,
  remaining_seconds INTEGER DEFAULT 900
);

-- 3. Break history table
CREATE TABLE IF NOT EXISTS break_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  worker_id UUID NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  started_at TIMESTAMPTZ NOT NULL,
  ended_at TIMESTAMPTZ,
  duration_minutes INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_break_requests_worker_id ON break_requests(worker_id);
CREATE INDEX IF NOT EXISTS idx_break_requests_status ON break_requests(status);
CREATE INDEX IF NOT EXISTS idx_break_history_worker_id ON break_history(worker_id);
CREATE INDEX IF NOT EXISTS idx_break_history_started_at ON break_history(started_at);

-- Enable Row Level Security (RLS)
ALTER TABLE workers ENABLE ROW LEVEL SECURITY;
ALTER TABLE break_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE break_history ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (adjust these based on your security needs)
-- For public access (since we're using anon key):
CREATE POLICY "Enable all access for workers" ON workers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for break_requests" ON break_requests FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Enable all access for break_history" ON break_history FOR ALL USING (true) WITH CHECK (true);

-- Enable realtime for all tables
ALTER PUBLICATION supabase_realtime ADD TABLE workers;
ALTER PUBLICATION supabase_realtime ADD TABLE break_requests;
ALTER PUBLICATION supabase_realtime ADD TABLE break_history;
