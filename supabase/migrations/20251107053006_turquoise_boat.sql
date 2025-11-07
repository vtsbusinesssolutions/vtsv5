/*
  # Fix RLS policies for contact submissions

  1. Security Updates
    - Drop and recreate INSERT policy for anonymous users
    - Ensure policy allows all required fields to be inserted
    - Add proper policy for authenticated users to read/update submissions
*/

-- Drop existing policies to recreate them properly
DROP POLICY IF EXISTS "Anyone can submit contact forms" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can read all submissions" ON contact_submissions;
DROP POLICY IF EXISTS "Authenticated users can update submissions" ON contact_submissions;

-- Create INSERT policy for anonymous users (allows contact form submissions)
CREATE POLICY "Allow anonymous contact form submissions"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create SELECT policy for authenticated users (admin access)
CREATE POLICY "Authenticated users can read submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);

-- Create UPDATE policy for authenticated users (admin access)
CREATE POLICY "Authenticated users can update submissions"
  ON contact_submissions
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);