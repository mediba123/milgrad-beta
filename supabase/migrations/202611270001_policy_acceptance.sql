-- MilGrad V7.1 candidate. Apply to an isolated Supabase test project first.
-- Do not enable the signup hook while the V7 frontend is still accepting signups.
begin;
create table if not exists public.milgrad_policy_acceptances (
  user_id uuid not null references auth.users(id) on delete cascade,
  policy_version text not null,
  accepted_at timestamptz not null default now(),
  source text not null check (source in ('signup','account_settings')),
  primary key (user_id, policy_version)
);
alter table public.milgrad_policy_acceptances enable row level security;
revoke all on public.milgrad_policy_acceptances from public, anon, authenticated;
grant select on public.milgrad_policy_acceptances to authenticated;
drop policy if exists milgrad_read_own_acceptances on public.milgrad_policy_acceptances;
create policy milgrad_read_own_acceptances on public.milgrad_policy_acceptances
  for select to authenticated using ((select auth.uid()) = user_id);

-- Auth hook: validates self-attested eligibility and explicit current policy agreement.
-- This is not proof of age. Enable in Authentication > Hooks after cutover.
create or replace function public.milgrad_before_user_created(event jsonb)
returns jsonb language plpgsql stable set search_path = '' as $$
declare m jsonb := event->'user'->'user_metadata';
begin
  if (m->'age_13_or_older_attested') is distinct from 'true'::jsonb
    or (m->'terms_accepted') is distinct from 'true'::jsonb
    or (m->'privacy_acknowledged') is distinct from 'true'::jsonb
    or (m->>'policy_version') is distinct from '2026-11-27-beta.1' then
    return jsonb_build_object('error',jsonb_build_object('http_code',400,
      'message','Complete the MilGrad eligibility and policy acknowledgment steps before registering.'));
  end if;
  return '{}'::jsonb;
end $$;
revoke all on function public.milgrad_before_user_created(jsonb) from public, anon, authenticated;
grant usage on schema public to supabase_auth_admin;
grant execute on function public.milgrad_before_user_created(jsonb) to supabase_auth_admin;

-- Record server time at actual account creation, not a client-provided timestamp.
-- Existing V7 signups still work until the hook is explicitly enabled.
create or replace function public.milgrad_capture_signup_policy()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.raw_user_meta_data->'age_13_or_older_attested' = 'true'::jsonb
    and new.raw_user_meta_data->'terms_accepted' = 'true'::jsonb
    and new.raw_user_meta_data->'privacy_acknowledged' = 'true'::jsonb
    and new.raw_user_meta_data->>'policy_version' = '2026-11-27-beta.1' then
    insert into public.milgrad_policy_acceptances(user_id,policy_version,source)
      values(new.id,'2026-11-27-beta.1','signup') on conflict do nothing;
  end if;
  return new;
end $$;
revoke all on function public.milgrad_capture_signup_policy() from public, anon, authenticated;
drop trigger if exists milgrad_capture_signup_policy on auth.users;
create trigger milgrad_capture_signup_policy after insert on auth.users
  for each row execute function public.milgrad_capture_signup_policy();

-- Existing accounts explicitly acknowledge the current policy in Account Settings.
-- No user ID or timestamp is supplied by the browser.
create or replace function public.milgrad_accept_policy(p_version text, p_terms boolean, p_privacy boolean, p_eligible boolean)
returns timestamptz language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); recorded timestamptz;
begin
  if uid is null or p_version is distinct from '2026-11-27-beta.1'
    or p_terms is distinct from true or p_privacy is distinct from true or p_eligible is distinct from true then
    raise exception 'Policy acceptance is incomplete' using errcode='22023';
  end if;
  insert into public.milgrad_policy_acceptances(user_id,policy_version,source)
    values(uid,p_version,'account_settings') on conflict do nothing;
  select accepted_at into recorded from public.milgrad_policy_acceptances
    where user_id=uid and policy_version=p_version;
  return recorded;
end $$;
revoke all on function public.milgrad_accept_policy(text,boolean,boolean,boolean) from public, anon, authenticated;
grant execute on function public.milgrad_accept_policy(text,boolean,boolean,boolean) to authenticated;
commit;
