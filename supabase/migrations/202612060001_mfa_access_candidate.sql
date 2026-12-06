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
commit;
