CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT EXISTS(SELECT 1 FROM public.user_roles WHERE user_id=_user_id AND role=_role) $$;
REVOKE ALL ON FUNCTION public.has_role(uuid,public.app_role) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid,public.app_role) TO authenticated,service_role;
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;
CREATE POLICY profiles_private_read ON public.profiles FOR SELECT TO authenticated USING (user_id=auth.uid() OR public.has_role(auth.uid(),'admin'));
REVOKE ALL ON public.profiles FROM anon,authenticated;
GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE(username,avatar_url,grade,class,grade_selected_at,background_type,background_value,lobby_card_image) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
CREATE VIEW public.player_profiles WITH (security_barrier=true) AS SELECT id,username,grade,level,total_xp,rank_tier,rank_stars,rank_points,wins,losses,avatar_url,elo_rating,elo_free,free_match_wins,free_match_losses,max_combo,background_type,background_value,active_kill_sound_pack_id,ranked_wins,perfect_clears,bot_wins,lobby_card_image,streak FROM public.profiles;
REVOKE ALL ON public.player_profiles FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.player_profiles TO authenticated,anon,service_role;
COMMENT ON VIEW public.player_profiles IS 'Intentional owner-executed, read-only public presentation allowlist. Never include auth IDs, class, balance, energy, contact data, ban details or private timestamps.';
CREATE FUNCTION public.teacher_student_profiles(p_grade integer,p_class text) RETURNS TABLE(id uuid,username text,level integer,grade integer,class text,total_xp integer,coins integer,wins integer,losses integer,streak integer) LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public AS $$ BEGIN
IF auth.uid() IS NULL OR NOT (public.has_role(auth.uid(),'admin') OR (public.has_role(auth.uid(),'teacher') AND EXISTS(SELECT 1 FROM public.teacher_classes t WHERE t.teacher_id=auth.uid() AND t.grade=p_grade AND t.class_name=p_class))) THEN RAISE EXCEPTION 'Not authorized for this class' USING ERRCODE='42501'; END IF;
RETURN QUERY SELECT p.id,p.username,p.level,p.grade,p.class,p.total_xp,p.coins,p.wins,p.losses,p.streak FROM public.profiles p WHERE p.grade=p_grade AND p.class=p_class ORDER BY p.total_xp DESC; END $$;
REVOKE ALL ON FUNCTION public.teacher_student_profiles(integer,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.teacher_student_profiles(integer,text) TO authenticated,service_role;
REVOKE ALL ON public.teams,public.team_members,public.team_join_requests FROM anon,authenticated;
GRANT SELECT ON public.teams,public.team_members,public.team_join_requests TO authenticated;
GRANT ALL ON public.teams,public.team_members,public.team_join_requests TO service_role;
DROP POLICY IF EXISTS "Users can join teams" ON public.team_members;
DROP POLICY IF EXISTS "Captain or requester can update" ON public.team_join_requests;
DROP POLICY IF EXISTS "Users can create requests" ON public.team_join_requests;
DROP POLICY IF EXISTS "Team requests viewable" ON public.team_join_requests;
CREATE POLICY team_requests_private_read ON public.team_join_requests FOR SELECT TO authenticated USING (EXISTS(SELECT 1 FROM public.profiles p WHERE p.user_id=auth.uid() AND (p.id=team_join_requests.profile_id OR p.id=(SELECT t.captain_id FROM public.teams t WHERE t.id=team_join_requests.team_id))) OR public.has_role(auth.uid(),'admin'));
UPDATE public.teams SET max_members=5 WHERE max_members IS DISTINCT FROM 5;
ALTER TABLE public.teams ALTER COLUMN max_members SET DEFAULT 5;
CREATE FUNCTION public.guard_team_capacity() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE captain uuid; BEGIN
PERFORM 1 FROM public.profiles WHERE id=NEW.profile_id FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'profile missing'; END IF;
SELECT captain_id INTO captain FROM public.teams WHERE id=NEW.team_id FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'team not found'; END IF;
IF EXISTS(SELECT 1 FROM public.team_members m WHERE m.profile_id=NEW.profile_id AND m.id<>NEW.id) THEN RAISE EXCEPTION 'already in a team'; END IF;
IF (SELECT count(*) FROM public.team_members m WHERE m.team_id=NEW.team_id AND m.id<>NEW.id)>=5 THEN RAISE EXCEPTION 'team is full'; END IF;
IF NEW.role IS DISTINCT FROM (CASE WHEN NEW.profile_id=captain THEN 'captain' ELSE 'member' END) THEN RAISE EXCEPTION 'invalid membership role'; END IF;
RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.guard_team_capacity() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER guard_team_capacity BEFORE INSERT OR UPDATE ON public.team_members FOR EACH ROW EXECUTE FUNCTION public.guard_team_capacity();
CREATE FUNCTION public.guard_team_settings() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN IF NEW.max_members IS DISTINCT FROM 5 THEN RAISE EXCEPTION 'team limit is 5'; END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.guard_team_settings() FROM PUBLIC,anon,authenticated;
CREATE TRIGGER guard_team_settings BEFORE INSERT OR UPDATE ON public.teams FOR EACH ROW EXECUTE FUNCTION public.guard_team_settings();
CREATE FUNCTION public.create_team(p_name text,p_description text DEFAULT NULL) RETURNS public.teams LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE pid uuid; t public.teams; BEGIN
SELECT id INTO pid FROM public.profiles WHERE user_id=auth.uid() AND (banned_until IS NULL OR banned_until<=now()) FOR UPDATE; IF pid IS NULL THEN RAISE EXCEPTION 'Account unavailable'; END IF;
IF char_length(trim(p_name)) NOT BETWEEN 1 AND 20 OR char_length(coalesce(p_description,''))>200 THEN RAISE EXCEPTION 'Invalid team details'; END IF;
IF EXISTS(SELECT 1 FROM public.team_members WHERE profile_id=pid) OR EXISTS(SELECT 1 FROM public.teams WHERE captain_id=pid) THEN RAISE EXCEPTION 'already in a team'; END IF;
INSERT INTO public.teams(name,description,captain_id,max_members) VALUES(trim(p_name),nullif(trim(p_description),''),pid,5) RETURNING * INTO t;
INSERT INTO public.team_members(team_id,profile_id,role) VALUES(t.id,pid,'captain'); RETURN t; END $$;
CREATE FUNCTION public.request_team_join(p_team_id uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE pid uuid; tid uuid; BEGIN
SELECT id INTO pid FROM public.profiles WHERE user_id=auth.uid() AND (banned_until IS NULL OR banned_until<=now()) FOR UPDATE; IF pid IS NULL THEN RAISE EXCEPTION 'Account unavailable'; END IF;
IF EXISTS(SELECT 1 FROM public.team_members WHERE profile_id=pid) OR EXISTS(SELECT 1 FROM public.teams WHERE captain_id=pid) THEN RAISE EXCEPTION 'already in a team'; END IF;
SELECT id INTO tid FROM public.teams WHERE id=p_team_id FOR UPDATE; IF tid IS NULL THEN RAISE EXCEPTION 'team not found'; END IF;
IF (SELECT count(*) FROM public.team_members WHERE team_id=tid)>=5 THEN RAISE EXCEPTION 'team is full'; END IF;
IF EXISTS(SELECT 1 FROM public.team_join_requests WHERE team_id=tid AND profile_id=pid AND status='pending') THEN RETURN jsonb_build_object('ok',true,'pending',true); END IF;
INSERT INTO public.team_join_requests(team_id,profile_id,status) VALUES(tid,pid,'pending'); RETURN jsonb_build_object('ok',true,'pending',true); END $$;
CREATE OR REPLACE FUNCTION public.handle_team_join_request(_request_id uuid,_accept boolean) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE pid uuid; req public.team_join_requests; t public.teams; BEGIN
SELECT id INTO pid FROM public.profiles WHERE user_id=auth.uid() AND (banned_until IS NULL OR banned_until<=now()); IF pid IS NULL THEN RAISE EXCEPTION 'Account unavailable'; END IF;
SELECT * INTO req FROM public.team_join_requests WHERE id=_request_id; IF NOT FOUND THEN RAISE EXCEPTION 'request not found'; END IF;
PERFORM 1 FROM public.profiles WHERE id=req.profile_id AND (banned_until IS NULL OR banned_until<=now()) FOR UPDATE; IF NOT FOUND AND _accept THEN RAISE EXCEPTION 'Account unavailable'; END IF;
SELECT * INTO t FROM public.teams WHERE id=req.team_id FOR UPDATE; IF t.id IS NULL THEN RAISE EXCEPTION 'team not found'; END IF;
IF t.captain_id<>pid THEN RAISE EXCEPTION 'only captain can handle requests'; END IF;
SELECT * INTO req FROM public.team_join_requests WHERE id=_request_id FOR UPDATE; IF req.status<>'pending' THEN RAISE EXCEPTION 'request already handled'; END IF;
IF _accept THEN
IF EXISTS(SELECT 1 FROM public.team_members WHERE profile_id=req.profile_id) OR EXISTS(SELECT 1 FROM public.teams WHERE captain_id=req.profile_id) THEN RAISE EXCEPTION 'already in a team'; END IF;
IF (SELECT count(*) FROM public.team_members WHERE team_id=t.id)>=5 THEN RAISE EXCEPTION 'team is full'; END IF;
INSERT INTO public.team_members(team_id,profile_id,role) VALUES(t.id,req.profile_id,'member'); END IF;
UPDATE public.team_join_requests SET status=CASE WHEN _accept THEN 'accepted' ELSE 'rejected' END WHERE id=_request_id;
RETURN jsonb_build_object('ok',true,'accepted',_accept); END $$;
CREATE FUNCTION public.leave_team(p_team_id uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE pid uuid; captain uuid; BEGIN
SELECT id INTO pid FROM public.profiles WHERE user_id=auth.uid() FOR UPDATE; IF pid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
SELECT captain_id INTO captain FROM public.teams WHERE id=p_team_id FOR UPDATE; IF captain=pid THEN RAISE EXCEPTION 'captain cannot leave'; END IF;
DELETE FROM public.team_members WHERE team_id=p_team_id AND profile_id=pid; RETURN jsonb_build_object('ok',true); END $$;
CREATE FUNCTION public.disband_team(p_team_id uuid) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE pid uuid; captain uuid; BEGIN
SELECT id INTO pid FROM public.profiles WHERE user_id=auth.uid() FOR UPDATE; IF pid IS NULL THEN RAISE EXCEPTION 'Unauthorized'; END IF;
SELECT captain_id INTO captain FROM public.teams WHERE id=p_team_id FOR UPDATE; IF captain IS NULL OR captain<>pid THEN RAISE EXCEPTION 'only captain can disband'; END IF;
DELETE FROM public.teams WHERE id=p_team_id; RETURN jsonb_build_object('ok',true); END $$;
REVOKE ALL ON FUNCTION public.create_team(text,text),public.request_team_join(uuid),public.handle_team_join_request(uuid,boolean),public.leave_team(uuid),public.disband_team(uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.create_team(text,text),public.request_team_join(uuid),public.handle_team_join_request(uuid,boolean),public.leave_team(uuid),public.disband_team(uuid) TO authenticated,service_role;