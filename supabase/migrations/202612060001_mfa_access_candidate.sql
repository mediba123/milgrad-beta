-- Candidate: deploy only after staging end-to-end tests and MFA recovery procedures.
begin;
-- Existing permissive owner/admin policies still apply; these restrictive policies
-- additionally require verified MFA and current policy acknowledgment.
create policy "Require verified MFA" on public.milgrad_policy_acceptances
  as restrictive for select to authenticated using ((select auth.jwt()->>'aal') = 'aal2');
create policy "Require MFA and current acceptance" on public.student_plans
  as restrictive for all to authenticated
  using ((select auth.jwt()->>'aal') = 'aal2' and exists (select 1 from public.milgrad_policy_acceptances p where p.user_id=(select auth.uid()) and p.policy_version='2026-11-27-beta.1'))
  with check ((select auth.jwt()->>'aal') = 'aal2' and exists (select 1 from public.milgrad_policy_acceptances p where p.user_id=(select auth.uid()) and p.policy_version='2026-11-27-beta.1'));
create policy "Require MFA and current acceptance" on public.milgrad_feedback
  as restrictive for all to authenticated
  using ((select auth.jwt()->>'aal') = 'aal2' and exists (select 1 from public.milgrad_policy_acceptances p where p.user_id=(select auth.uid()) and p.policy_version='2026-11-27-beta.1'))
  with check ((select auth.jwt()->>'aal') = 'aal2' and exists (select 1 from public.milgrad_policy_acceptances p where p.user_id=(select auth.uid()) and p.policy_version='2026-11-27-beta.1'));
create policy "Require verified MFA" on public.milgrad_admins
  as restrictive for all to authenticated using ((select auth.jwt()->>'aal') = 'aal2') with check ((select auth.jwt()->>'aal') = 'aal2');
-- Require AAL2 for the existing policy-acceptance RPC as well.
create or replace function public.milgrad_accept_policy(p_version text, p_terms boolean, p_privacy boolean, p_eligible boolean)
returns timestamptz language plpgsql security definer set search_path = '' as $
declare uid uuid := auth.uid(); recorded timestamptz;
begin
  if uid is null or (auth.jwt()->>'aal') is distinct from 'aal2'
    or p_version is distinct from '2026-11-27-beta.1'
    or p_terms is distinct from true or p_privacy is distinct from true or p_eligible is distinct from true then
    raise exception 'Verified MFA and policy acceptance are required' using errcode='22023';
  end if;
  insert into public.milgrad_policy_acceptances(user_id,policy_version,source)
    values(uid,'2026-11-27-beta.1','account_settings') on conflict do nothing;
  select accepted_at into recorded from public.milgrad_policy_acceptances
    where user_id=uid and policy_version=p_version;
  return recorded;
end $;
revoke all on function public.milgrad_accept_policy(text,boolean,boolean,boolean) from public, anon, authenticated;
grant execute on function public.milgrad_accept_policy(text,boolean,boolean,boolean) to authenticated;
commit;
