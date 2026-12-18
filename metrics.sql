-- Optional Supabase migration. Anonymous daily counters only.
begin;
create table if not exists public.milgrad_counts (
 day date not null, entry text not null, event text not null, hits bigint not null,
 primary key(day,entry,event)
);
alter table public.milgrad_counts enable row level security;
revoke all on public.milgrad_counts from anon, authenticated, public;
create or replace function public.milgrad_count_event(entry_page text,event_name text)
returns void language plpgsql security definer set search_path='' as $$
begin
 if entry_page in ('active-duty-college','amu-vs-umgc','armyignited-guide','best-colleges-military-transfer','career-readiness','credit-calculator','duty-station-education','education-tools','fort-bragg-education-center','fort-campbell-education-center','fort-hood-education-center','fort-jackson-education-center','fort-leavenworth-education-center','fort-riley-education-center','fort-stewart-education-center','fort-wainwright-education-center','graduation-planning','hunter-army-airfield-education-center','index','jblm-education-center','jst-guide','military-education-planner','military-transfer-credits','military-tuition-assistance','sophia-military-transfer','start-your-education','umgc-vs-wgu','university-comparison')
 and event_name in ('open','calculate','plan_saved','registration') then
 insert into public.milgrad_counts as c values ((now() at time zone 'America/Los_Angeles')::date,entry_page,event_name,1)
 on conflict(day,entry,event) do update set hits=c.hits+1;
 end if;
end $$;
revoke all on function public.milgrad_count_event(text,text) from public;
grant execute on function public.milgrad_count_event(text,text) to anon,authenticated;
commit;
