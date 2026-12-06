-- Client Stories Video Management & Admin Role-Based Access Migration
-- Strictly enforces 3 permanent client story slots (1, 2, 3) and role-based admin authorization.

-- 1. Role-based administrator table (no public self-registration)
CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'admin' CHECK (role = 'admin'),
  created_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON public.admin_users FROM anon, authenticated;
GRANT SELECT ON public.admin_users TO authenticated;
GRANT ALL ON public.admin_users TO service_role;

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can verify their own role"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id AND role = 'admin');

-- Helper function for RLS policies
CREATE OR REPLACE FUNCTION public.is_story_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
      AND role = 'admin'
  );
$$;

-- 2. Dedicated Client Stories table (strictly 3 fixed slots: 1, 2, 3)
CREATE TABLE IF NOT EXISTS public.client_stories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_position smallint NOT NULL UNIQUE CHECK (slot_position BETWEEN 1 AND 3),
  episode_label text NOT NULL CHECK (char_length(episode_label) BETWEEN 1 AND 32),
  episode_title text NOT NULL CHECK (char_length(episode_title) BETWEEN 1 AND 120),
  client_name text NOT NULL CHECK (char_length(client_name) BETWEEN 1 AND 100),
  business_name text NOT NULL DEFAULT '' CHECK (char_length(business_name) <= 120),
  designation text NOT NULL DEFAULT '' CHECK (char_length(designation) <= 160),
  video_storage_path text CHECK (video_storage_path IS NULL OR char_length(video_storage_path) <= 500),
  video_public_url text CHECK (video_public_url IS NULL OR char_length(video_public_url) <= 1000),
  thumbnail_storage_path text CHECK (thumbnail_storage_path IS NULL OR char_length(thumbnail_storage_path) <= 500),
  thumbnail_public_url text CHECK (thumbnail_public_url IS NULL OR char_length(thumbnail_public_url) <= 1000),
  accessible_description text CHECK (accessible_description IS NULL OR char_length(accessible_description) <= 400),
  is_published boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);

REVOKE ALL ON public.client_stories FROM anon, authenticated;
GRANT SELECT ON public.client_stories TO anon, authenticated;
GRANT UPDATE ON public.client_stories TO authenticated;
GRANT ALL ON public.client_stories TO service_role;

ALTER TABLE public.client_stories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read published client stories"
  ON public.client_stories
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true AND slot_position BETWEEN 1 AND 3);

CREATE POLICY "Admins can read all client stories"
  ON public.client_stories
  FOR SELECT
  TO authenticated
  USING (public.is_story_admin());

CREATE POLICY "Admins can update client stories"
  ON public.client_stories
  FOR UPDATE
  TO authenticated
  USING (public.is_story_admin() AND slot_position BETWEEN 1 AND 3)
  WITH CHECK (public.is_story_admin() AND slot_position BETWEEN 1 AND 3);

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION public.touch_client_stories_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_client_stories_updated_at ON public.client_stories;
CREATE TRIGGER trg_client_stories_updated_at
  BEFORE UPDATE ON public.client_stories
  FOR EACH ROW
  EXECUTE FUNCTION public.touch_client_stories_updated_at();

-- Seed exactly three permanent story slots (idempotent)
INSERT INTO public.client_stories (
  slot_position,
  episode_label,
  episode_title,
  client_name,
  business_name,
  designation,
  accessible_description,
  is_published
)
VALUES
  (
    1,
    'EP - 1',
    'Zero to Brand',
    'Arjun Mehta',
    'D2C Brand',
    'Founder',
    'Client testimonial video featuring Arjun Mehta sharing brand growth with Multimedia Marketing.',
    true
  ),
  (
    2,
    'EP - 2',
    'Studio That Sells',
    'Riya Kapoor',
    'Fashion Studio',
    'Owner',
    'Client testimonial video featuring Riya Kapoor on growing fashion studio sales.',
    true
  ),
  (
    3,
    'EP - 3',
    'Cafés on the Rise',
    'Vikram Shah',
    'Café Chain',
    'Owner',
    'Client testimonial video featuring Vikram Shah on scaling local café footfall and digital reach.',
    true
  )
ON CONFLICT (slot_position) DO NOTHING;

-- 3. Persistent Supabase Storage bucket for client story videos & thumbnails
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'client-stories-media',
  'client-stories-media',
  true,
  104857600,
  ARRAY['video/mp4', 'video/webm', 'image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Public can view client story media"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'client-stories-media');

CREATE POLICY "Admins can upload client story media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'client-stories-media' AND public.is_story_admin());

CREATE POLICY "Admins can update client story media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'client-stories-media' AND public.is_story_admin())
  WITH CHECK (bucket_id = 'client-stories-media' AND public.is_story_admin());

CREATE POLICY "Admins can delete client story media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'client-stories-media' AND public.is_story_admin());
