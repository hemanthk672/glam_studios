/*
  # Create Appointments Table for Glam Studios Madhurawada

  ## Summary
  Creates the appointments table to store booking requests from website visitors.

  ## New Tables
  - `appointments`
    - `id` (uuid, primary key)
    - `name` (text) - Customer's full name
    - `phone` (text) - Customer's phone number
    - `service` (text) - Requested service
    - `date` (text) - Preferred appointment date
    - `time_slot` (text) - Preferred time slot
    - `notes` (text, nullable) - Additional notes
    - `status` (text) - Appointment status: pending, confirmed, cancelled
    - `created_at` (timestamptz) - Record creation time

  ## Security
  - RLS enabled on appointments table
  - Public can insert (to submit bookings)
  - Only authenticated users (admin) can read, update, delete
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  date text NOT NULL,
  time_slot text NOT NULL,
  notes text DEFAULT '',
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit appointment"
  ON appointments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update appointments"
  ON appointments
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
