-- Owner only. Last seven complete Pacific days vs previous seven.
with ranges as (select (now() at time zone 'America/Los_Angeles')::date as today)
select case when day>=today-7 then 'Latest' else 'Previous' end as period,
entry, sum(hits) filter(where event='open') as page_opens,
sum(hits) filter(where event='calculate') as calculator_starts,
sum(hits) filter(where event='registration') as signup_responses,
sum(hits) filter(where event='plan_saved') as first_saves
from public.milgrad_counts cross join ranges
where day>=today-14 and day<today group by 1,2 order by 1,3 desc nulls last;
