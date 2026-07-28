-- MemoirKita: create the event row when a couple signs up.
--
-- The schema defined public_handle_new_user() but never attached it to
-- auth.users, so signing up created an auth user and no event — every
-- scanned QR landed on "Event not found".

-- 1. Attach the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public_handle_new_user();

-- 2. Backfill events for users who signed up before the trigger existed
INSERT INTO public.events (id, slug, title, date, couple_name, email, password_hash, venue)
SELECT
  u.id,
  COALESCE(NULLIF(u.raw_user_meta_data->>'slug', ''), 'galeri-' || left(u.id::text, 8)),
  COALESCE(NULLIF(u.raw_user_meta_data->>'title', ''), 'Galeri'),
  COALESCE(NULLIF(u.raw_user_meta_data->>'date', '')::DATE, CURRENT_DATE),
  COALESCE(NULLIF(u.raw_user_meta_data->>'couple_name', ''), 'Pasangan'),
  u.email,
  u.encrypted_password,
  u.raw_user_meta_data->>'venue'
FROM auth.users u
LEFT JOIN public.events e ON e.id = u.id
WHERE e.id IS NULL;
