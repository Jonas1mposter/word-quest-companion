DO $mig$
DECLARE d text;
BEGIN
  d := pg_get_functiondef('public.award_badges_for_profile(uuid)'::regprocedure);
  d := replace(d, $q$level_progress WHERE profile_id=p_id AND status='completed'$q$,
                  $q$level_sessions WHERE profile_id=p_id AND completed_at IS NOT NULL$q$);
  EXECUTE d;
END
$mig$;