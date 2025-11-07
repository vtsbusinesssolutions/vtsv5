/*
  # Disable RLS for contact_submissions table

  This migration disables Row Level Security for the contact_submissions table
  to allow anonymous users to submit contact forms without authentication.
  
  1. Changes
    - Disable RLS on contact_submissions table
    - Drop all existing policies
  
  2. Security Note
    - This allows anonymous insertions for contact forms
    - Consider re-enabling RLS with proper policies if admin access is needed
*/

-- Disable Row Level Security for contact_submissions table
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies to clean up
DROP POLICY IF EXISTS "Enable insert for anonymous users" ON contact_submissions;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON contact_submissions;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON contact_submissions;
DROP POLICY IF EXISTS "Allow anonymous contact form submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Allow authenticated users to read submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Allow authenticated users to update submissions" ON contact_submissions;