-- MilGrad beta feedback and narrowly scoped feedback administration.
create table public.milgrad_admins (
 user_id uuid primary key references auth.users(id) on delete cascade,
 granted_at timestamptz not null default now()
);
alter table public.milgrad_admins enable row level security;
revoke all on public.milgrad_admins from public, anon, authenticated;
grant select(user_id) on public.milgrad_admins to authenticated;
create policy "Read own admin membership" on public.milgrad_admins for select to authenticated using ((select auth.uid())=user_id);
create table public.milgrad_feedback (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 category text not null check(category in ('bug','idea','academic','accessibility','other')),
 subject text not null check(char_length(btrim(subject)) between 3 and 120),
 message text not null check(char_length(btrim(message)) between 10 and 2000),
 status text not null default 'new' check(status in ('new','reviewing','planned','resolved','closed')),
 created_at timestamptz not null default now()
);
alter table public.milgrad_feedback enable row level security;
revoke all on public.milgrad_feedback from public, anon, authenticated;
grant select(id,user_id,category,subject,message,status,created_at), insert(category,subject,message), update(status) on public.milgrad_feedback to authenticated;
create index milgrad_feedback_owner_date on public.milgrad_feedback(user_id,created_at desc);
create index milgrad_feedback_date on public.milgrad_feedback(created_at desc);
create policy "Read own feedback" on public.milgrad_feedback for select to authenticated using ((select auth.uid())=user_id);
create policy "Submit own feedback" on public.milgrad_feedback for insert to authenticated with check ((select auth.uid())=user_id and status='new');
create policy "Feedback admins read" on public.milgrad_feedback for select to authenticated using (exists(select 1 from public.milgrad_admins a where a.user_id=(select auth.uid())));
create policy "Feedback admins change status" on public.milgrad_feedback for update to authenticated using (exists(select 1 from public.milgrad_admins a where a.user_id=(select auth.uid()))) with check (exists(select 1 from public.milgrad_admins a where a.user_id=(select auth.uid())));
-- No client writes to membership, no administrator access to academic plans, and no anonymous feedback.
