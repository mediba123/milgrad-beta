-- MyMilGrad read-only operations dashboard. No visitor tracking or new user data.
begin;
create schema if not exists milgrad_internal;
revoke all on schema milgrad_internal from public, anon, authenticated;
grant usage on schema milgrad_internal to authenticated;

create or replace function milgrad_internal.admin_metrics() returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare result jsonb;
begin
  if auth.uid() is null
    or not exists(select 1 from public.milgrad_admins a where a.user_id=auth.uid())
    or not exists(select 1 from auth.sessions s where s.user_id=auth.uid() and s.id::text=auth.jwt()->>'session_id')
  then raise exception 'Administrator access required' using errcode='42501'; end if;

  select jsonb_build_object(
    'as_of', now(),
    'accounts', count(*),
    'confirmed', count(*) filter (where email_confirmed_at is not null),
    'new_7d', count(*) filter (where created_at >= now()-interval '7 days'),
    'signed_in_7d', count(*) filter (where last_sign_in_at >= now()-interval '7 days'),
    'signed_in_30d', count(*) filter (where last_sign_in_at >= now()-interval '30 days'),
    'saved_plans', (select count(*) from public.student_plans p join auth.users u on u.id=p.user_id where not u.is_anonymous and u.deleted_at is null),
    'updated_plans_7d', (select count(*) from public.student_plans p join auth.users u on u.id=p.user_id where not u.is_anonymous and u.deleted_at is null and p.updated_at>=now()-interval '7 days'),
    'feedback_total', (select count(*) from public.milgrad_feedback),
    'feedback_open', (select count(*) from public.milgrad_feedback where status in ('new','reviewing','planned')),
    'daily_signups', (select coalesce(jsonb_agg(jsonb_build_object('day',d.day,'total',d.total) order by d.day),'[]'::jsonb)
      from (select g.day::date as day, count(u.id) as total
        from generate_series((now() at time zone 'UTC')::date-13,(now() at time zone 'UTC')::date,interval '1 day') g(day)
        left join auth.users u on (u.created_at at time zone 'UTC')::date=g.day::date and not u.is_anonymous and u.deleted_at is null
        group by g.day) d)
  ) into result from auth.users where not is_anonymous and deleted_at is null;
  return result;
end;
$$;
revoke all on function milgrad_internal.admin_metrics() from public, anon, authenticated;
grant execute on function milgrad_internal.admin_metrics() to authenticated;

create or replace function public.milgrad_admin_metrics() returns jsonb
language sql stable security invoker set search_path=''
as $$ select milgrad_internal.admin_metrics(); $$;
revoke all on function public.milgrad_admin_metrics() from public, anon, authenticated;
grant execute on function public.milgrad_admin_metrics() to authenticated;
commit;