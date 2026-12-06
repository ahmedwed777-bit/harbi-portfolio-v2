begin;
alter table public.service_requests add column service_label text not null default '' check(char_length(service_label)<=200),
 add column project_name text not null default '' check(char_length(project_name)<=80),
 add column location text not null default '' check(char_length(location)<=100),
 add column budget text not null default '' check(budget in ('','low','mid','high')),
 add column timeline text not null default 'flexible' check(timeline in ('flexible','month','quarter','later')),
 add column features text[] not null default '{}' check(features <@ array['responsive','accounts','payments','dashboard']::text[] and cardinality(features)<=4);
grant insert(service_label,project_name,location,budget,timeline,features) on public.service_requests to authenticated;
create index guest_request_email_date on public.service_requests(lower(email),created_at desc) where user_id is null;
create index guest_contact_email_date on public.contact_messages(lower(email),created_at desc) where user_id is null;
create index guest_request_date on public.service_requests(created_at desc) where user_id is null;
create index guest_contact_date on public.contact_messages(created_at desc) where user_id is null;
-- Guest submission does not grant anonymous table access; the RPC has fixed columns and coarse quotas.
create function public.submit_guest_inquiry(p_kind text,p_name text,p_email text,p_details text,p_service_id text default null,p_service_label text default '',p_project_name text default '',p_location text default '',p_budget text default '',p_timeline text default 'flexible',p_features text[] default '{}')
returns uuid language plpgsql security definer set search_path='' as $$
declare rid uuid; recent_count bigint; normalized_email text:=lower(btrim(p_email));
begin
 if auth.uid() is not null then raise exception using errcode='42501',message='Guest only'; end if;
 if p_kind is null or p_kind not in ('service','contact') or p_name is null or char_length(btrim(p_name)) not between 1 and 100 or normalized_email is null or char_length(normalized_email)>254 or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' or p_details is null or char_length(btrim(p_details)) not between 1 and 10000 then
  raise exception using errcode='22023',message='Invalid inquiry'; end if;
 -- Serialize guest writes for a predictable global quota. At launch add CAPTCHA/edge abuse protection.
 perform pg_catalog.pg_advisory_xact_lock(918271::bigint);
 select (select count(*) from public.service_requests where user_id is null and lower(email)=normalized_email and created_at>now()-interval '1 hour')+(select count(*) from public.contact_messages where user_id is null and lower(email)=normalized_email and created_at>now()-interval '1 hour') into recent_count;
 if recent_count>=5 then raise exception using errcode='P0001',message='GUEST_RATE_LIMIT'; end if;
 select (select count(*) from public.service_requests where user_id is null and created_at>now()-interval '1 hour')+(select count(*) from public.contact_messages where user_id is null and created_at>now()-interval '1 hour') into recent_count;
 if recent_count>=500 then raise exception using errcode='P0001',message='GUEST_RATE_LIMIT'; end if;
 if p_kind='service' then
  if p_service_id is not null and not exists(select 1 from public.services where id=p_service_id and published) then raise exception using errcode='22023',message='Invalid service'; end if;
  insert into public.service_requests(user_id,service_id,name,email,details,service_label,project_name,location,budget,timeline,features)
  values(null,p_service_id,btrim(p_name),normalized_email,btrim(p_details),coalesce(p_service_label,''),coalesce(p_project_name,''),coalesce(p_location,''),coalesce(p_budget,''),coalesce(p_timeline,'flexible'),coalesce(p_features,'{}')) returning id into rid;
 else
  insert into public.contact_messages(user_id,name,email,body) values(null,btrim(p_name),normalized_email,btrim(p_details)) returning id into rid;
 end if;
 return rid;
end; $$;
revoke all on function public.submit_guest_inquiry(text,text,text,text,text,text,text,text,text,text,text[]) from public,authenticated;
grant execute on function public.submit_guest_inquiry(text,text,text,text,text,text,text,text,text,text,text[]) to anon;
commit;
