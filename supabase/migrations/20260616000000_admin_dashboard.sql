-- Create function to get all users (restricted to abhimaddheshiya45)
CREATE OR REPLACE FUNCTION public.admin_get_all_users()
RETURNS TABLE (
  id uuid,
  username text,
  display_name text,
  email text,
  created_at timestamptz,
  last_sign_in_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  -- Security check: check if the requesting user's profile username is 'abhimaddheshiya45'
  -- or their ID corresponds to 'abhimaddheshiya45'
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
      AND (lower(profiles.username) = 'abhimaddheshiya45' OR profiles.id::text = 'abhimaddheshiya45')
  ) AND auth.uid()::text <> 'abhimaddheshiya45' THEN
    RAISE EXCEPTION 'Access Denied';
  END IF;

  RETURN QUERY
  SELECT 
    p.id,
    p.username,
    p.display_name,
    u.email::text,
    p.created_at,
    u.last_sign_in_at
  FROM public.profiles p
  LEFT JOIN auth.users u ON p.id = u.id
  ORDER BY p.created_at DESC;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_get_all_users() FROM public;
GRANT EXECUTE ON FUNCTION public.admin_get_all_users() TO authenticated;

-- Create function to delete a user (restricted to abhimaddheshiya45)
CREATE OR REPLACE FUNCTION public.admin_delete_user(_user_id uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  -- Security check: check if the requesting user's profile username is 'abhimaddheshiya45'
  -- or their ID corresponds to 'abhimaddheshiya45'
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE profiles.id = auth.uid() 
      AND (lower(profiles.username) = 'abhimaddheshiya45' OR profiles.id::text = 'abhimaddheshiya45')
  ) AND auth.uid()::text <> 'abhimaddheshiya45' THEN
    RAISE EXCEPTION 'Access Denied';
  END IF;

  -- Prevent deleting yourself
  IF _user_id = auth.uid() THEN
    RAISE EXCEPTION 'Cannot delete yourself';
  END IF;

  DELETE FROM auth.users WHERE id = _user_id;
  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.admin_delete_user(uuid) FROM public;
GRANT EXECUTE ON FUNCTION public.admin_delete_user(uuid) TO authenticated;
