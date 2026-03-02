

# Phase 3: Backend & Auth Setup

## Overview
Enable Lovable Cloud (Supabase) and set up authentication, database tables, and RLS policies for Vireon AI.

## Step 1: Enable Lovable Cloud
- Enable Lovable Cloud to get a Supabase backend with PostgreSQL, auth, and edge functions.

## Step 2: Database Schema (Migrations)

**profiles table** — stores user metadata:
- `id` (uuid, FK to auth.users, PK)
- `full_name` (text)
- `avatar_url` (text)
- `selected_platform` (text, nullable — YouTube/Instagram/TikTok/LinkedIn/X)
- `created_at`, `updated_at` (timestamps)

**user_roles table** — subscription-based access control (separate from profiles per security rules):
- `id` (uuid, PK)
- `user_id` (uuid, FK to auth.users, cascade delete)
- `role` (app_role enum: 'free', 'pro', 'agency')
- Unique constraint on (user_id, role)

**user_usage table** — tracks daily prediction limits:
- `id` (uuid, PK)
- `user_id` (uuid, FK to auth.users, cascade delete, not null)
- `date` (date, default today)
- `prediction_count` (integer, default 0)
- Unique constraint on (user_id, date)

**Trigger**: Auto-create profile + default 'free' role on signup.

**Security definer function**: `has_role(uuid, app_role)` for RLS without recursion.

## Step 3: RLS Policies
- **profiles**: Users can read/update their own profile only
- **user_roles**: Users can read their own roles; admins can manage all (via `has_role`)
- **user_usage**: Users can read/update their own usage; insert own rows

## Step 4: Auth Integration (Frontend)
- Create `src/integrations/supabase/client.ts` with Supabase client
- Create `src/contexts/AuthContext.tsx` with `onAuthStateChange` listener + `getSession`
- Wrap app in `AuthProvider`
- Update **Login** page: wire up email/password `signInWithPassword` + Google OAuth button
- Update **Signup** page: wire up `signUp` with email/password + Google OAuth
- Create **ResetPassword** page at `/reset-password`
- Create `ProtectedRoute` component that redirects to `/login` if not authenticated
- Add `/dashboard` route placeholder (protected)

## Step 5: Auth UI Updates
- Remove `disabled` from Login/Signup buttons
- Add form state management with loading/error states
- Add toast notifications for auth events
- Update Navbar to show user avatar + logout when authenticated

## Technical Notes
- Google OAuth requires the user to configure Google Cloud Console credentials and add them in Supabase dashboard — we'll add instructions in the UI
- The `selected_platform` field on profiles will be used in Phase 4 for the platform selection screen
- Role enum uses 'free'/'pro'/'agency' to map directly to subscription tiers

