begin;
create index if not exists visitor_hash_date on public.visitor_sessions(visitor_hash,started_at desc);
create index if not exists analytics_kind_date on public.analytics_events(kind,created_at);
create function public.record_visit(p_visitor text,p_kind text,p_page text,p_project text) returns void language plpgsql security definer set search_path='' as $$
declare sid uuid;
begin
 if p_visitor is null or p_visitor !~ '^[0-9a-f]{64}$' then raise exception 'invalid visitor'; end if;
 if p_kind='page_view' then
  if p_page is null or p_page not in ('index','projects','services','cv','contact','account') or p_project is not null then raise exception 'invalid page'; end if;
 elsif p_kind='project_view' then
  if p_page is not null or not exists(select 1 from public.projects where id=p_project and published) then raise exception 'invalid project'; end if;
 else raise exception 'invalid event'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_visitor,0));
 select id into sid from public.visitor_sessions where visitor_hash=p_visitor and coalesce(ended_at,started_at)>now()-interval '30 minutes' order by started_at desc limit 1;
 if sid is null then insert into public.visitor_sessions(visitor_hash,ended_at) values(p_visitor,now()) returning id into sid; end if;
 if exists(select 1 from public.analytics_events where session_id=sid and kind=p_kind and page is not distinct from p_page and project_id is not distinct from p_project and created_at>now()-interval '5 seconds') then return; end if;
 if (select count(*) from public.analytics_events where session_id=sid and created_at>now()-interval '1 minute')>=60 then return; end if;
 insert into public.analytics_events(session_id,kind,page,project_id) values(sid,p_kind,p_page,p_project);
 update public.visitor_sessions set ended_at=now() where id=sid;
end; $$;
revoke all on function public.record_visit(text,text,text,text) from public;
grant execute on function public.record_visit(text,text,text,text) to anon,authenticated;
create function public.record_login() returns void language plpgsql security definer set search_path='' as $$
begin if auth.uid() is null then raise exception 'authentication required';end if;
 if not exists(select 1 from public.login_events where user_id=auth.uid() and created_at>now()-interval '10 seconds') then insert into public.login_events(user_id) values(auth.uid());end if;end; $$;
revoke all on function public.record_login() from public;
grant execute on function public.record_login() to authenticated;
create function public.admin_summary(p_days int) returns jsonb language plpgsql stable security definer set search_path='' as $$
declare start_at timestamptz; result jsonb;
begin
 if not public.is_admin() then raise exception 'forbidden' using errcode='42501';end if;
 if p_days is null or p_days<1 or p_days>366 then raise exception 'invalid period';end if;
 start_at=date_trunc('day',now())-(p_days-1)*interval '1 day';
 select jsonb_build_object('visitors',(select count(distinct visitor_hash) from public.visitor_sessions where coalesce(ended_at,started_at)>=start_at),'visits',(select count(*) from public.visitor_sessions where started_at>=start_at),'page_views',(select count(*) from public.analytics_events where kind='page_view' and created_at>=start_at),'project_views',(select count(*) from public.analytics_events where kind='project_view' and created_at>=start_at),'users',(select count(*) from public.profiles),'new_users',(select count(*) from public.profiles where created_at>=start_at),'logins',(select count(*) from public.login_events where created_at>=start_at),'likes',(select count(*) from public.project_likes where created_at>=start_at),'comments',(select count(*) from public.comments where created_at>=start_at),'reviews',(select count(*) from public.reviews where created_at>=start_at),'requests',(select count(*) from public.service_requests where created_at>=start_at),'messages',(select count(*) from public.contact_messages where created_at>=start_at),'daily',(select coalesce(jsonb_agg(to_jsonb(d) order by d.day),'[]'::jsonb) from (select day::date as day,(select count(*) from public.analytics_events where kind='page_view' and created_at>=day and created_at<day+interval '1 day') as views,(select count(*) from public.service_requests where created_at>=day and created_at<day+interval '1 day') as requests,(select count(*) from public.profiles where created_at>=day and created_at<day+interval '1 day') as users,(select count(*) from public.visitor_sessions where started_at>=day and started_at<day+interval '1 day') as visits,(select count(*) from public.comments where created_at>=day and created_at<day+interval '1 day') as comments,(select count(*) from public.project_likes where created_at>=day and created_at<day+interval '1 day') as likes from generate_series(start_at,date_trunc('day',now()),interval '1 day') day) d)) into result;
 return result;
end; $$;
revoke all on function public.admin_summary(int) from public;
grant execute on function public.admin_summary(int) to authenticated;
create function public.notify_request_status() returns trigger language plpgsql security definer set search_path='' as $$
begin if new.status is distinct from old.status and new.user_id is not null then insert into public.notifications(user_id,message) values(new.user_id,'Service request '||new.id||': '||new.status);end if;return new;end; $$;
revoke all on function public.notify_request_status() from public;
create trigger harbi_request_notification after update of status on public.service_requests for each row execute function public.notify_request_status();
create function public.review_summary() returns jsonb language sql stable security definer set search_path='' as $$ select jsonb_build_object('total',count(*),'average',avg(rating)) from public.reviews where status='approved'; $$;
revoke all on function public.review_summary() from public;
grant execute on function public.review_summary() to anon,authenticated;
commit;
