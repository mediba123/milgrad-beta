create table milgrad_internal.usage_days (
 k bytea not null, d date not null, source text not null,
 events text[] not null default '{}', primary key(k,d)
);
create index usage_days_date on milgrad_internal.usage_days(d);
alter table milgrad_internal.usage_days enable row level security;
revoke all on milgrad_internal.usage_days from public,anon,authenticated;

create function public.milgrad_record_usage(browser_id uuid, action text, channel text)
returns void language plpgsql security definer set search_path='' as $$
declare
 today date := (now() at time zone 'UTC')::date;
 token bytea := sha256(uuid_send(browser_id));
 flags text[];
begin
 if browser_id is null then return; end if;
 if action='forget' then delete from milgrad_internal.usage_days where k=token; return; end if;
 if channel is null or channel not in ('Direct or unknown','Google','Facebook','Instagram','Other referral')
 or action is null or action not in ('visit','attempt','failed','account','overview','guide','profile','courses','funding','study','smartpath','catalog','semester','settings','help','education','transfer','tuition','graduation','station','start') then return; end if;
 flags:=array[action];
 if action='account' then
   if auth.uid() is null or not exists(select from auth.sessions s where s.user_id=auth.uid() and s.id::text=(auth.jwt()->>'session_id')) then return; end if;
   if exists(select from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and u.deleted_at is null and u.created_at>=now()-interval '7 days' and exists(select from milgrad_internal.usage_days where k=token and 'attempt'=any(events) and d=(u.created_at at time zone 'UTC')::date)) then flags:=flags||array['converted']; end if;
 end if;
 delete from milgrad_internal.usage_days where d<today-119;
 insert into milgrad_internal.usage_days as t(k,d,source,events) values(token,today,channel,flags)
 on conflict(k,d) do update set events=array(select distinct x from unnest(t.events||excluded.events) x)
 where not t.events @> excluded.events;
end $$;
revoke all on function public.milgrad_record_usage(uuid,text,text) from public,anon,authenticated;
grant execute on function public.milgrad_record_usage(uuid,text,text) to anon,authenticated;

create function public.milgrad_usage_summary() returns jsonb language plpgsql stable security definer set search_path='' as $$
declare today date := (now() at time zone 'UTC')::date; result jsonb;
begin
 perform milgrad_internal.admin_metrics();
 with history as (select * from milgrad_internal.usage_days where d between today-119 and today),
 recent as (select * from history where d>=today-29),
 visitors as (select k,min(d) first_day,(array_agg(source order by d))[1] src,
 bool_or('attempt'=any(events)) tried,bool_or('failed'=any(events)) failed,
 bool_or('converted'=any(events)) signed from recent group by k),
 cohort as (select k,min(d) joined from history where 'account'=any(events) group by k),
 retention as (select n,count(c.k) eligible,count(h.k) retained from unnest(array[7,30,90]) n
 left join cohort c on c.joined+n between today-29 and today-1
 left join history h on h.k=c.k and h.d=c.joined+n and 'account'=any(h.events) group by n)
 select jsonb_build_object('since',(select min(d) from history),'visitors',count(*),
 'returning',count(*) filter(where exists(select from history h where h.k=v.k and h.d<(select max(r.d) from recent r where r.k=v.k))),
 'attempts',count(*) filter(where tried),'failures',count(*) filter(where failed),'conversions',count(*) filter(where tried and signed),
 'sources',(select jsonb_object_agg(src,num) from (select src,count(*) num from visitors group by src) a),
 'features',(select jsonb_object_agg(feature,num) from (select feature,count(distinct k) num from recent cross join lateral unnest(events) feature where feature not in ('visit','account','converted','attempt','failed') group by feature) a),
 'retention',(select jsonb_agg(to_jsonb(retention) order by n) from retention)) into result from visitors v;
 return result;
end $$;
revoke all on function public.milgrad_usage_summary() from public,anon,authenticated;
grant execute on function public.milgrad_usage_summary() to authenticated;