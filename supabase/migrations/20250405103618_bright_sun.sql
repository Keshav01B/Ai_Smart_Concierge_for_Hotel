/*
  # Initial Schema Setup for Hotel Service Automation

  1. New Tables
    - `service_requests`
      - Core table for guest service requests
      - Includes request details, status, and timestamps
    - `feedback`
      - Stores guest feedback and ratings
      - Links to service requests
    - `staff`
      - Basic staff information
      - No authentication, just staff ID validation

  2. Security
    - Enable RLS on all tables
    - Add policies for read/write access
*/

-- Service Requests Table
CREATE TABLE IF NOT EXISTS service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  room_number text NOT NULL,
  service_type text NOT NULL,
  description text NOT NULL,
  preferred_time timestamptz,
  status text NOT NULL DEFAULT 'Received',
  eta timestamptz,
  assigned_staff_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Feedback Table
CREATE TABLE IF NOT EXISTS feedback (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_request_id uuid REFERENCES service_requests(id),
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  sentiment text,
  created_at timestamptz DEFAULT now()
);

-- Staff Table (Simple, no auth)
CREATE TABLE IF NOT EXISTS staff (
  id text PRIMARY KEY,
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE service_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;

-- Policies for service_requests
CREATE POLICY "Anyone can view service requests"
  ON service_requests
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert service requests"
  ON service_requests
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can update service requests"
  ON service_requests
  FOR UPDATE
  TO public
  USING (true);

-- Policies for feedback
CREATE POLICY "Anyone can view feedback"
  ON feedback
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert feedback"
  ON feedback
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Policies for staff
CREATE POLICY "Anyone can view staff"
  ON staff
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can insert staff"
  ON staff
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for updating timestamp
CREATE TRIGGER update_service_requests_updated_at
  BEFORE UPDATE ON service_requests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();