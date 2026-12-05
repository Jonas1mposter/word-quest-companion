ALTER POLICY "Members see own team roster; admins see all" ON public.team_members
USING (team_id IN (SELECT public.my_team_ids()) OR (SELECT public.has_role((SELECT auth.uid()), 'admin')));