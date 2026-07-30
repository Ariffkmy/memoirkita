-- MemoirKita Migration 01: ceremony details + admin write access
-- Run this in Supabase SQL Editor on an existing database.
-- (supabase-schema.sql already includes everything below for fresh installs.)

-- Run this AFTER supabase/migrations/*.sql — section 4 below supersedes the
-- trigger those files install.

-- 1. Ceremony / venue details
ALTER TABLE events ADD COLUMN IF NOT EXISTS venue VARCHAR(255);
ALTER TABLE events ADD COLUMN IF NOT EXISTS audio_url TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS venue_name VARCHAR(255);
ALTER TABLE events ADD COLUMN IF NOT EXISTS venue_address TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS venue_map_url TEXT;
ALTER TABLE events ADD COLUMN IF NOT EXISTS ceremony_start TIME;
ALTER TABLE events ADD COLUMN IF NOT EXISTS ceremony_end TIME;
ALTER TABLE events ADD COLUMN IF NOT EXISTS host_names VARCHAR(255);
ALTER TABLE events ADD COLUMN IF NOT EXISTS contact_phone VARCHAR(50);

-- 2. Guests need to read the event row to see ceremony info on /g/:slug.
--    Previously only the owning couple (auth.uid() = id) could SELECT, which
--    meant the public gallery relied on the anon key bypassing nothing at all.
DROP POLICY IF EXISTS "Anyone can view active events" ON events;
CREATE POLICY "Anyone can view active events" ON events
  FOR SELECT USING (is_active = true);

-- 3. Admin access.
--    The helper is (re)created here because databases provisioned from an
--    earlier supabase-schema.sql have no is_admin() — every policy below
--    calls it, so it must exist first.
--    Keep the email list in sync with ADMIN_EMAILS in src/adminConfig.js.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT (auth.jwt() ->> 'email') IN ('nakrayadigitalcard@gmail.com');
$$ LANGUAGE sql STABLE SECURITY DEFINER;

DROP POLICY IF EXISTS "Admins can view all events" ON events;
CREATE POLICY "Admins can view all events" ON events
  FOR SELECT USING (is_admin());

DROP POLICY IF EXISTS "Admins can view all photos" ON photos;
CREATE POLICY "Admins can view all photos" ON photos
  FOR SELECT USING (is_admin());

-- Admin write access (previously admins were SELECT-only, and there was no
-- INSERT policy on events at all, so creating an event from the UI failed).
DROP POLICY IF EXISTS "Admins can create events" ON events;
CREATE POLICY "Admins can create events" ON events
  FOR INSERT WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Admins can update events" ON events;
CREATE POLICY "Admins can update events" ON events
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Admins can delete events" ON events;
CREATE POLICY "Admins can delete events" ON events
  FOR DELETE USING (is_admin());

DROP POLICY IF EXISTS "Admins can manage photos" ON photos;
CREATE POLICY "Admins can manage photos" ON photos
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Admins can delete photos" ON photos;
CREATE POLICY "Admins can delete photos" ON photos
  FOR DELETE USING (is_admin());

-- 4. The signup trigger inserted blank slug/title/date, which produced events
--    with an empty slug (breaking /g/:slug) and collided on the UNIQUE index
--    for the second such signup. Fall back to generated values instead.
CREATE OR REPLACE FUNCTION public_handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.events (id, slug, title, date, couple_name, email, password_hash, venue, is_active)
  VALUES (
    NEW.id,
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'slug', ''), 'event-' || SUBSTRING(NEW.id::TEXT, 1, 8)),
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'title', ''), 'Our Wedding'),
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'date', '')::DATE, CURRENT_DATE),
    COALESCE(NULLIF(NEW.raw_user_meta_data->>'couple_name', ''), SPLIT_PART(NEW.email, '@', 1)),
    NEW.email,
    NEW.encrypted_password,
    NEW.raw_user_meta_data->>'venue',
    -- The create-gallery wizard hands out a QR immediately, so guests must be
    -- able to read the gallery right away.
    true
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
