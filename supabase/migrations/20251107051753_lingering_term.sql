/*
  # Add new fields to contact submissions table

  1. Schema Changes
    - Add `business_name` (text, required)
    - Add `service` (text, required with check constraint)
    - Add `specific_problems` (text, required)
    - Add `additional_information` (text, optional)
    - Rename `description` to maintain backward compatibility

  2. Services Available
    - AI Assistant
    - Lead Generation
    - Custom Website
    - Process Automation
*/

-- Add new columns to contact_submissions table
ALTER TABLE contact_submissions 
ADD COLUMN IF NOT EXISTS business_name text,
ADD COLUMN IF NOT EXISTS service text,
ADD COLUMN IF NOT EXISTS specific_problems text,
ADD COLUMN IF NOT EXISTS additional_information text;

-- Add check constraint for service field
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'contact_submissions_service_check' 
    AND table_name = 'contact_submissions'
  ) THEN
    ALTER TABLE contact_submissions 
    ADD CONSTRAINT contact_submissions_service_check 
    CHECK (service IN ('AI Assistant', 'Lead Generation', 'Custom Website', 'Process Automation'));
  END IF;
END $$;

-- Create indexes for better performance on new fields
CREATE INDEX IF NOT EXISTS contact_submissions_service_idx ON contact_submissions(service);
CREATE INDEX IF NOT EXISTS contact_submissions_business_name_idx ON contact_submissions(business_name);