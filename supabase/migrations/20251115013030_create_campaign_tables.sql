/*
  # Create campaign management tables

  1. New Tables
    - `supporters`: Track campaign supporters and volunteers
      - `id` (uuid, primary key)
      - `name` (text) - Full name
      - `phone` (text) - Phone number
      - `email` (text, optional) - Email address
      - `locality` (text) - Bounda, Brobo, Mamini, Bouaké, etc.
      - `role` (text) - supporter, volunteer, contact
      - `status` (text) - active, inactive
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `contact_messages`: Store contact form submissions
      - `id` (uuid, primary key)
      - `name` (text) - Sender's name
      - `phone` (text) - Sender's phone
      - `locality` (text) - Sender's locality
      - `message` (text) - Message content
      - `status` (text) - new, read, responded
      - `created_at` (timestamp)

    - `campaign_events`: Track campaign events and meetings
      - `id` (uuid, primary key)
      - `title` (text) - Event title
      - `description` (text) - Event description
      - `location` (text) - Event location
      - `event_date` (timestamp) - When the event takes place
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Public read access for campaign_events
    - Public write access for supporters and contact_messages (for form submissions)
*/

CREATE TABLE IF NOT EXISTS supporters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text,
  locality text NOT NULL,
  role text DEFAULT 'supporter',
  status text DEFAULT 'active',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  locality text NOT NULL,
  message text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS campaign_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  location text NOT NULL,
  event_date timestamptz NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE supporters ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaign_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create supporter record"
  ON supporters FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view supporters count"
  ON supporters FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Anyone can create contact message"
  ON contact_messages FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Anyone can view campaign events"
  ON campaign_events FOR SELECT
  TO public
  USING (true);

CREATE INDEX idx_supporters_locality ON supporters(locality);
CREATE INDEX idx_supporters_created_at ON supporters(created_at);
CREATE INDEX idx_contact_messages_created_at ON contact_messages(created_at);
CREATE INDEX idx_campaign_events_date ON campaign_events(event_date);
