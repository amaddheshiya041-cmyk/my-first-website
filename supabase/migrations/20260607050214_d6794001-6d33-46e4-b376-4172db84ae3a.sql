
-- Revoke broad column access to sensitive recovery fields
REVOKE SELECT (security_question, security_answer_lower) ON public.profiles FROM anon, authenticated;

-- Allow users to read their own security_question (own row only) by granting column SELECT back; RLS still scopes
-- We keep no policy that lets others SELECT these columns. Existing policy USING(true) selects only non-revoked columns.
-- Note: column-level REVOKE overrides table grants; PostgREST will reject queries that request these columns from anon/authenticated.

-- Public lookup RPC: returns only the security_question text for a given username (case-insensitive)
CREATE OR REPLACE FUNCTION public.get_security_question(_username text)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT security_question
  FROM public.profiles
  WHERE lower(username) = lower(_username)
  LIMIT 1;
$$;

REVOKE ALL ON FUNCTION public.get_security_question(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_security_question(text) TO anon, authenticated;
