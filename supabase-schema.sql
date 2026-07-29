-- MemoirKita Schema
-- Run this in Supabase SQL Editor

-- 1. Events table
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  slug VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  couple_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  theme VARCHAR(50) DEFAULT 'botanical',
  font_pair VARCHAR(50) DEFAULT 'playfair-inter',
  accent_color VARCHAR(7) DEFAULT '#c9a94e',
  is_active BOOLEAN DEFAULT true,
  welcome_message TEXT DEFAULT 'Scan to share your wishes!',
  -- Ceremony / venue details.
  -- NOTE: `venue` is written by the public create-gallery wizard, while the
  -- admin form writes the venue_name/address/map_url trio. The guest gallery
  -- falls back `venue || venue_name`. Worth unifying onto one column later.
  venue VARCHAR(255),
  audio_url TEXT,
  venue_name VARCHAR(255),
  venue_address TEXT,
  venue_map_url TEXT,
  ceremony_start TIME,
  ceremony_end TIME,
  host_names VARCHAR(255),
  contact_phone VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Photos table
CREATE TABLE photos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  guest_name VARCHAR(255),
  message TEXT,
  is_approved BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Storage bucket
-- Run this via Supabase Dashboard or API:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('memoir-photos', 'memoir-photos', true);

-- 4. Auth trigger: auto-create event profile
CREATE OR REPLACE FUNCTION public_handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Blank metadata used to produce an empty slug (breaking /g/:slug and
  -- colliding on the UNIQUE index for the second such signup), so every
  -- required column falls back to a generated value.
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
    -- The create-gallery wizard hands the couple a QR immediately, so the
    -- gallery must be readable by guests right away. Admins can still pull
    -- an event offline from the dashboard.
    true
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. RLS Policies
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Events: couple can only see their own event
CREATE POLICY "Users can view own event" ON events
  FOR SELECT USING (auth.uid() = id);

-- Events: guests need the event row to render the public gallery at /g/:slug
CREATE POLICY "Anyone can view active events" ON events
  FOR SELECT USING (is_active = true);

CREATE POLICY "Users can update own event" ON events
  FOR UPDATE USING (auth.uid() = id);

-- Photos: anyone can view approved photos (public gallery)
CREATE POLICY "Anyone can view approved photos" ON photos
  FOR SELECT USING (is_approved = true);

-- Photos: couple can view all their photos
CREATE POLICY "Couple can view all photos" ON photos
  FOR SELECT USING (
    event_id IN (SELECT id FROM events WHERE auth.uid() = id)
  );

-- Photos: anyone can insert (guests uploading)
CREATE POLICY "Anyone can upload photos" ON photos
  FOR INSERT WITH CHECK (true);

-- Photos: couple can manage their photos
CREATE POLICY "Couple can manage photos" ON photos
  FOR UPDATE USING (
    event_id IN (SELECT id FROM events WHERE auth.uid() = id)
  );

CREATE POLICY "Couple can delete photos" ON photos
  FOR DELETE USING (
    event_id IN (SELECT id FROM events WHERE auth.uid() = id)
  );

-- 6. Storage RLS
CREATE POLICY "Anyone can view photos" ON storage.objects
  FOR SELECT USING (bucket_id = 'memoir-photos');

CREATE POLICY "Anyone can upload photos" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'memoir-photos');

CREATE POLICY "Event owners can delete photos" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'memoir-photos'
    AND (storage.foldername(name))[1] IN (
      SELECT slug FROM events WHERE auth.uid() = id
    )
  );

-- 7. Admin access
-- Keep this list in sync with ADMIN_EMAILS in src/adminConfig.js
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $$
  SELECT (auth.jwt() ->> 'email') IN ('nakrayadigitalcard@gmail.com');
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE POLICY "Admins can view all events" ON events
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can create events" ON events
  FOR INSERT WITH CHECK (is_admin());

CREATE POLICY "Admins can update events" ON events
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Admins can delete events" ON events
  FOR DELETE USING (is_admin());

CREATE POLICY "Admins can view all photos" ON photos
  FOR SELECT USING (is_admin());

CREATE POLICY "Admins can manage photos" ON photos
  FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Admins can delete photos" ON photos
  FOR DELETE USING (is_admin());

-- ─────────────────────────────────────────────────────────────
-- 8. Signup trigger
--    The function above was defined but never attached, so signing
--    up created an auth user and no event — every scanned QR hit
--    "Event not found".
-- ─────────────────────────────────────────────────────────────
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public_handle_new_user();
