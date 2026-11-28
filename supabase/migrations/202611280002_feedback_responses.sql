-- A single current response per feedback report, visible only through existing RLS.
alter table public.milgrad_feedback add column admin_response text check (admin_response is null or char_length(btrim(admin_response)) between 1 and 2000);
grant select(admin_response), update(admin_response) on public.milgrad_feedback to authenticated;
-- SECURITY INVOKER: membership is checked through existing own-row membership policy.
create function public.milgrad_feedback_summary() returns table(status text, total bigint)
language sql stable security invoker set search_path=''
as $$
 select f.status,count(*) from public.milgrad_feedback f
 where exists(select 1 from public.milgrad_admins a where a.user_id=(select auth.uid()))
 group by f.status;
$$;
revoke all on function public.milgrad_feedback_summary() from public, anon, authenticated;
grant execute on function public.milgrad_feedback_summary() to authenticated;
