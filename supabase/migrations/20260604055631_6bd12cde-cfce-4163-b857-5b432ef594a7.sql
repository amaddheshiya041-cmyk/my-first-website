
-- 1. Extend profiles
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS bio text,
  ADD COLUMN IF NOT EXISTS top_favorites jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS security_question text,
  ADD COLUMN IF NOT EXISTS security_answer_lower text;

-- 2. Follows
CREATE TABLE IF NOT EXISTS public.follows (
  follower_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  following_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id <> following_id)
);
GRANT SELECT, INSERT, DELETE ON public.follows TO authenticated;
GRANT ALL ON public.follows TO service_role;
ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Follows readable by authenticated" ON public.follows
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users insert own follow" ON public.follows
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = follower_id);
CREATE POLICY "Users delete own follow" ON public.follows
  FOR DELETE TO authenticated USING (auth.uid() = follower_id);

-- 3. Activity feed
CREATE TABLE IF NOT EXISTS public.activity_feed (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  kind text NOT NULL, -- 'added' | 'status_change' | 'rated' | 'favorited'
  media_id text,
  media_title text,
  media_poster text,
  media_category text,
  payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS activity_feed_user_created ON public.activity_feed (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS activity_feed_created ON public.activity_feed (created_at DESC);
GRANT SELECT, INSERT, DELETE ON public.activity_feed TO authenticated;
GRANT ALL ON public.activity_feed TO service_role;
ALTER TABLE public.activity_feed ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Feed readable to self and followers" ON public.activity_feed
  FOR SELECT TO authenticated USING (
    user_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.follows f WHERE f.follower_id = auth.uid() AND f.following_id = activity_feed.user_id)
  );
CREATE POLICY "Users insert own activity" ON public.activity_feed
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own activity" ON public.activity_feed
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 4. Likes
CREATE TABLE IF NOT EXISTS public.activity_likes (
  activity_id uuid NOT NULL REFERENCES public.activity_feed(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (activity_id, user_id)
);
GRANT SELECT, INSERT, DELETE ON public.activity_likes TO authenticated;
GRANT ALL ON public.activity_likes TO service_role;
ALTER TABLE public.activity_likes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Likes readable by authenticated" ON public.activity_likes
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users like as self" ON public.activity_likes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users unlike own" ON public.activity_likes
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 5. Comments
CREATE TABLE IF NOT EXISTS public.activity_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid NOT NULL REFERENCES public.activity_feed(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS activity_comments_activity ON public.activity_comments (activity_id, created_at);
GRANT SELECT, INSERT, DELETE ON public.activity_comments TO authenticated;
GRANT ALL ON public.activity_comments TO service_role;
ALTER TABLE public.activity_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Comments readable by authenticated" ON public.activity_comments
  FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users comment as self" ON public.activity_comments
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own comment" ON public.activity_comments
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- 6. Hide security_answer_lower: public view excludes it. Restrict profiles SELECT to authenticated to limit raw access.
DROP POLICY IF EXISTS "Profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Profiles viewable by authenticated" ON public.profiles
  FOR SELECT TO authenticated USING (true);

-- 7. Password reset via security question (case-insensitive)
CREATE OR REPLACE FUNCTION public.reset_password_with_security_answer(
  _username text,
  _answer text,
  _new_password text
) RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
DECLARE
  _uid uuid;
  _stored text;
BEGIN
  IF length(coalesce(_new_password, '')) < 6 THEN
    RAISE EXCEPTION 'Password must be at least 6 characters';
  END IF;
  SELECT id, security_answer_lower INTO _uid, _stored
    FROM public.profiles WHERE lower(username) = lower(_username);
  IF _uid IS NULL OR _stored IS NULL THEN
    RETURN false;
  END IF;
  IF _stored <> lower(trim(coalesce(_answer, ''))) THEN
    RETURN false;
  END IF;
  UPDATE auth.users
    SET encrypted_password = extensions.crypt(_new_password, extensions.gen_salt('bf')),
        updated_at = now()
    WHERE id = _uid;
  RETURN true;
END;
$$;
REVOKE ALL ON FUNCTION public.reset_password_with_security_answer(text, text, text) FROM public;
GRANT EXECUTE ON FUNCTION public.reset_password_with_security_answer(text, text, text) TO anon, authenticated;

-- 8. Update handle_new_user to capture security question/answer + bio
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name, avatar_url, security_question, security_answer_lower)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'username',
    COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url',
    NEW.raw_user_meta_data->>'security_question',
    lower(trim(NEW.raw_user_meta_data->>'security_answer'))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 9. Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.activity_feed;
ALTER PUBLICATION supabase_realtime ADD TABLE public.activity_likes;
ALTER PUBLICATION supabase_realtime ADD TABLE public.activity_comments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.follows;
