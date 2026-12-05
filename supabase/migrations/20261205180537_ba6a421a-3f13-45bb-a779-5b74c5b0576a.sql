CREATE OR REPLACE FUNCTION public.my_team_ids()
RETURNS SETOF uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT tm.team_id FROM public.team_members tm
  JOIN public.profiles p ON p.id = tm.profile_id
  WHERE p.user_id = auth.uid()
$$;
REVOKE EXECUTE ON FUNCTION public.my_team_ids() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.my_team_ids() TO authenticated, service_role;

DROP POLICY IF EXISTS "Team members are viewable" ON public.team_members;
CREATE POLICY "Members see own team roster; admins see all"
ON public.team_members FOR SELECT TO authenticated
USING (
  team_id IN (SELECT public.my_team_ids())
  OR public.has_role(auth.uid(), 'admin')
);

CREATE OR REPLACE FUNCTION public.team_public_stats(p_team_ids uuid[])
RETURNS TABLE(team_id uuid, member_count integer, total_xp bigint, total_wins bigint)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT tm.team_id, count(*)::int, coalesce(sum(p.total_xp),0)::bigint, coalesce(sum(p.wins),0)::bigint
  FROM public.team_members tm JOIN public.profiles p ON p.id = tm.profile_id
  WHERE auth.uid() IS NOT NULL AND tm.team_id = ANY(p_team_ids[1:200])
  GROUP BY tm.team_id
$$;
REVOKE EXECUTE ON FUNCTION public.team_public_stats(uuid[]) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.team_public_stats(uuid[]) TO authenticated, service_role;