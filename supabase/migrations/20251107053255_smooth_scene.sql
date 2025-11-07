/*
  # Fix RLS Policy for Anonymous Contact Submissions

  1. Security Changes
    - Drop existing restrictive policies
    - Create permissive INSERT policy for anonymous users
    - Maintain read/update access for authenticated users
    - Ensure contact form submissions work without authentication

  This migration specifically addresses the RLS violation error preventing
  anonymous users from submitting contact forms.
*/

-- Drop all existing policies to start fresh
DROP POLICY IF EXISTS "Allow anonymous contact form submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can read submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can update submissions" ON contact_submissions;

-- Ensure RLS is enabled
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Create a permissive INSERT policy for anonymous users (anon role)
CREATE POLICY "Enable insert for anonymous users"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to read all submissions
CREATE POLICY "Enable read for authenticated users"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to update submissions
CREATE POLICY "Enable update for authenticated users"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);