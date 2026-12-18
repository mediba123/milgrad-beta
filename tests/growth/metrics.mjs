import {PGlite} from '@electric-sql/pglite';
import fs from 'node:fs';
const db=new PGlite();
await db.exec('create role anon; create role authenticated;'+fs.readFileSync(new URL('../../metrics.sql',import.meta.url),'utf8'));
await db.exec("set role anon; select public.milgrad_count_event('index','open');select public.milgrad_count_event('index','open');select public.milgrad_count_event('no','open'); reset role; update public.milgrad_counts set day=day-1");
const rows=(await db.query(fs.readFileSync(new URL('../../weekly.sql',import.meta.url),'utf8'))).rows; if(rows.length!==1 || Number(rows[0].page_opens)!==2)throw Error('counter mismatch');console.log(rows);
