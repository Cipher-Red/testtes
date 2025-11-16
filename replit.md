# Break Tracker - Real-Time Worker Break Management System

## Overview

Break Tracker is a real-time break management system that helps supervisors efficiently manage worker breaks with live updates, queue management, and comprehensive tracking. The application features two main interfaces: a supervisor dashboard for managing break requests and an active breaks system, and a worker portal where employees can request breaks and view their status.

The system enforces a 60-minute daily break limit per worker, provides real-time notifications with sound alerts, manages break queues, and includes automatic daily resets at 4 AM with manual reset capabilities for testing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: Next.js 16 with React 19 using the App Router pattern
- Server-side rendering for initial page loads
- Client-side components for real-time interactivity
- Type-safe development with TypeScript

**UI Component System**: Radix UI primitives with custom styling
- Accessible, headless components from Radix UI
- Custom themed components in `/components/ui`
- Consistent design system using CSS variables
- Tailwind CSS for utility-first styling with custom animations

**State Management**: React hooks and local state
- `useState` and `useEffect` for component state
- Real-time data synchronized via Supabase subscriptions
- LocalStorage for caching worker data and preferences
- No global state management library (Redux/Zustand) - component-local state preferred

**Routing**: Next.js App Router
- Main supervisor dashboard at `/` (app/page.tsx)
- Worker portal at `/worker` (app/worker/page.tsx)
- File-based routing convention

### Backend Architecture

**Database**: Supabase (PostgreSQL)
- Three main tables:
  - `workers`: Store worker information
  - `break_requests`: Track break requests and status changes
  - `break_history`: Archive completed breaks for reporting
- Row-level security policies for data access control
- Real-time subscriptions enabled on all tables

**Real-time Communication**: Supabase WebSocket subscriptions
- Live updates for break requests, worker status changes
- Bi-directional communication between supervisor and worker interfaces
- Automatic reconnection handling
- Event-driven architecture for status changes

**Client Architecture**: Two Supabase client patterns
- Browser client (`lib/supabase/client.ts`) for client components
- Server client (`lib/supabase/server.ts`) for server components/actions
- Cookie-based session management via Supabase SSR

### Data Flow Patterns

**Break Request Workflow**:
1. Worker submits break request → Creates `break_requests` record with 'pending' status
2. Supervisor receives real-time notification via WebSocket subscription
3. Supervisor approves/denies → Updates status to 'approved' or removes record
4. Approved requests move to 'on_break' status when worker starts break
5. Break completion updates status to 'completed' and creates `break_history` record

**Daily Reset Mechanism**:
- Automatic reset at 4 AM clears daily break minutes
- Manual reset option available via supervisor dashboard
- Reset updates all worker records and clears active break data

**Queue Management**:
- FIFO queue for pending break requests
- Real-time position updates for workers in queue
- Configurable maximum concurrent breaks (default: 3 slots)
- Queue position calculated client-side from request timestamps

### Data Storage Solutions

**Primary Database**: PostgreSQL via Supabase
- Relational data model for workers, requests, and history
- JSONB fields for flexible metadata storage
- Timestamptz for timezone-aware date handling

**Client-side Caching**: Browser LocalStorage
- Cached worker data for offline resilience
- User preferences (audio settings, logged-in worker)
- Performance optimization for frequent reads

**Session Management**: Cookie-based via Supabase Auth
- Secure, httpOnly cookies for authentication state
- Automatic token refresh
- No custom authentication implementation

### External Dependencies

**Supabase**: Backend-as-a-Service platform
- PostgreSQL database hosting
- Real-time WebSocket infrastructure
- Authentication and authorization
- RESTful API generation
- Row-level security policies
- Connection managed via `@supabase/supabase-js` and `@supabase/ssr` packages

**UI Libraries**:
- Radix UI: Accessible component primitives (@radix-ui/react-* packages)
- Tailwind CSS: Utility-first styling framework
- Lucide React: Icon library
- date-fns: Date formatting and manipulation

**Form Management**:
- React Hook Form: Form state management
- Zod: Schema validation (@hookform/resolvers for integration)

**Analytics**: Vercel Analytics for usage tracking

**Export Functionality**: 
- Client-side CSV generation for Excel exports
- No external export library - custom implementation in `lib/excel-export.ts`

### Design Decisions

**Real-time over Polling**: WebSocket subscriptions chosen for instant updates vs. HTTP polling
- Pros: Lower latency, reduced server load, better UX
- Cons: Requires persistent connection, more complex error handling
- Rationale: Break management requires immediate notifications

**Client-side Queue Management**: Queue position calculated in browser vs. server-managed queue
- Pros: Reduced database queries, faster UI updates
- Cons: Potential inconsistencies if client clocks differ
- Rationale: Performance optimization for frequent position checks

**LocalStorage Caching**: Client-side caching for resilience
- Pros: Offline capability, faster initial loads
- Cons: Data staleness possible, storage limits
- Rationale: Improves UX during network issues

**Two-Portal Architecture**: Separate interfaces for supervisors and workers
- Pros: Role-specific optimized UX, clearer separation of concerns
- Cons: Code duplication between portals
- Rationale: Different user needs require different workflows

**Supabase Real-time Policies**: Real-time enabled on all tables
- Requirement: Must manually enable in Supabase dashboard (Database → Replication)
- Rationale: Application depends on instant data synchronization

## Recent Changes

### November 16, 2025 - Project Setup Complete
- Extracted and integrated code from provided archive
- Configured Next.js to run on port 5000 for Replit compatibility
- Set up Supabase integration with environment variables
- Created database schema file (supabase-schema.sql) for easy setup
- Updated .gitignore for Next.js project structure
- Configured dev server workflow
- Created comprehensive documentation (README.md, SETUP.md)
- Application running successfully with real-time capabilities ready

## Setup Status

✅ Next.js application configured and running on port 5000
✅ Supabase connection configured with environment variables
✅ Development workflow active
✅ Database schema prepared (needs to be run in Supabase SQL Editor)
⚠️ Real-time replication needs to be enabled in Supabase dashboard

## Next Steps for User

1. Run the SQL schema in Supabase SQL Editor (supabase-schema.sql)
2. Enable real-time replication for all three tables in Supabase dashboard
3. Add first worker via Supervisor Dashboard
4. Test the Worker Portal
5. Verify real-time synchronization between portals