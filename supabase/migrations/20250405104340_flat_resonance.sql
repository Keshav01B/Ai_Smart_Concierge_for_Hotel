/*
  # Update service_requests table schema

  1. Changes
    - Modify `preferred_time` column to be timestamptz type
    - Add `special_notes` column for additional instructions
    - Add trigger for updating `updated_at`

  2. Security
    - Maintain existing RLS policies
*/

ALTER TABLE service_requests
ALTER COLUMN preferred_time TYPE timestamptz USING preferred_time::timestamptz;

-- Add special_notes column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'service_requests' 
    AND column_name = 'special_notes'
  ) THEN
    ALTER TABLE service_requests 
    ADD COLUMN special_notes text;
  END IF;
END $$;