/*
  # Add preferred_time column to service_requests table

  1. Changes
    - Add `preferred_time` column to `service_requests` table
    - Column is nullable TEXT type to store time preferences
*/

DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'service_requests' 
    AND column_name = 'preferred_time'
  ) THEN
    ALTER TABLE service_requests 
    ADD COLUMN preferred_time TEXT;
  END IF;
END $$;