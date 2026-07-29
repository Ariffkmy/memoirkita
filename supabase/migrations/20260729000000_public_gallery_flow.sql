-- MemoirKita: public gallery flow (create → QR → guest gallery)

-- 1. Ceremony details captured by the create-gallery wizard
ALTER TABLE events ADD COLUMN IF NOT EXISTS venue VARCHAR(255);
ALTER TABLE events ADD COLUMN IF NOT EXISTS audio_url TEXT;

-- 2. Guests are anonymous, so they need read access to the event behind a
--    scanned QR. Without this every guest sees "Event not found".
DROP POLICY IF EXISTS "Anyone can view active events" ON events;
CREATE POLICY "Anyone can view active events" ON events
  FOR SELECT USING (is_active = true);

-- 3. Carry venue through the signup trigger so the wizard writes it in one
--    step (an anonymous client cannot UPDATE events).
CREATE OR REPLACE FUNCTION public_handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.events (id, slug, title, date, couple_name, email, password_hash, venue)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'slug',
    NEW.raw_user_meta_data->>'title',
    (NEW.raw_user_meta_data->>'date')::DATE,
    NEW.raw_user_meta_data->>'couple_name',
    NEW.email,
    NEW.encrypted_password,
    NEW.raw_user_meta_data->>'venue'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
