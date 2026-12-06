-- HARBI V1. Apply once to a new Supabase project using the SQL editor or CLI.
begin;
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text not null default '' check (char_length(display_name)<=100),
 created_at timestamptz not null default now()
);
create table public.user_roles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('admin','customer'))
);
create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
 select exists(select 1 from public.user_roles where user_id=(select auth.uid()) and role='admin');
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon;
create function public.create_profile() returns trigger language plpgsql security definer set search_path='' as $$
begin
 insert into public.profiles(id,display_name) values(new.id,left(coalesce(new.raw_user_meta_data->>'name',''),100));
 insert into public.user_roles(user_id,role) values(new.id,'customer');
 return new;
end; $$;
revoke all on function public.create_profile() from public;
create trigger harbi_new_user after insert on auth.users for each row execute function public.create_profile();
insert into public.profiles(id,display_name) select id,left(coalesce(raw_user_meta_data->>'name',''),100) from auth.users on conflict do nothing;
insert into public.user_roles(user_id,role) select id,'customer' from auth.users on conflict do nothing;
create table public.projects (
 id text primary key default gen_random_uuid()::text check(char_length(id) between 1 and 100),
 title text not null check(char_length(title) between 1 and 200), title_en text not null default '',
 category text not null default 'web', category_ar text not null default '', category_en text not null default '',
 summary text not null default '', summary_en text not null default '', status text not null default '', status_en text not null default '',
 image text not null default '', image_alt_ar text not null default '', image_alt_en text not null default '',
 tags text[] not null default '{}', featured boolean not null default false, year text not null default '',
 published boolean not null default false, sort_order integer not null default 0,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.services (
 id text primary key default gen_random_uuid()::text, name text not null check(char_length(name) between 1 and 200), name_en text not null default '',
 description text not null default '', description_en text not null default '', image text not null default '', contact_service text not null default 'other',
 published boolean not null default false, sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table public.credentials (
 id text primary key default gen_random_uuid()::text, type text not null check(type in ('certificate','experience')),
 title text not null check(char_length(title) between 1 and 200), title_en text not null default '', organization text not null default '',
 date_label text not null default '', description text not null default '', description_en text not null default '', file_path text,
 published boolean not null default false, sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table public.skills (
 id text primary key default gen_random_uuid()::text, name text not null check(char_length(name) between 1 and 100), name_en text not null default '',
 level text not null default '', published boolean not null default false, sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table public.site_content (
 id text primary key, content_ar text not null default '', content_en text not null default '',
 published boolean not null default false, sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table public.site_settings (id text primary key, value jsonb not null, created_at timestamptz not null default now());
create table public.media_files (
 id uuid primary key default gen_random_uuid(), path text not null unique, mime_type text not null, bytes bigint not null check(bytes between 1 and 10485760),
 uploaded_by uuid references auth.users on delete set null default auth.uid(), created_at timestamptz not null default now()
);
create table public.project_images (
 id uuid primary key default gen_random_uuid(), project_id text not null references public.projects on delete restrict,
 media_id uuid not null references public.media_files on delete restrict, alt_ar text not null default '', alt_en text not null default '',
 sort_order integer not null default 0, unique(project_id,media_id), created_at timestamptz not null default now()
);
create table public.comments (
 id uuid primary key default gen_random_uuid(), project_id text not null references public.projects on delete restrict,
 user_id uuid references auth.users on delete set null default auth.uid(), parent_id uuid references public.comments on delete restrict,
 body text not null check(char_length(btrim(body)) between 1 and 2000), status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now(), unique(id,project_id), foreign key(parent_id,project_id) references public.comments(id,project_id)
);
create table public.project_likes (
 user_id uuid not null references auth.users on delete cascade default auth.uid(), project_id text not null references public.projects on delete restrict,
 created_at timestamptz not null default now(), primary key(user_id,project_id)
);
create table public.reviews (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete set null default auth.uid(),
 display_name text not null check(char_length(display_name) between 1 and 100), body text not null check(char_length(btrim(body)) between 1 and 2000),
 rating integer not null check(rating between 1 and 5), status text not null default 'pending' check(status in ('pending','approved','rejected')),
 created_at timestamptz not null default now()
);
create table public.service_requests (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete set null default auth.uid(), service_id text references public.services on delete restrict,
 name text not null check(char_length(name) between 1 and 100), email text not null check(char_length(email) between 3 and 254),
 phone text not null default '', subject text not null default '', details text not null check(char_length(btrim(details)) between 1 and 10000),
 status text not null default 'new' check(status in ('new','reviewing','accepted','in_progress','completed','rejected','cancelled','archived')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.contact_messages (
 id uuid primary key default gen_random_uuid(), user_id uuid references auth.users on delete set null default auth.uid(),
 name text not null check(char_length(name) between 1 and 100), email text not null check(char_length(email) between 3 and 254),
 body text not null check(char_length(btrim(body)) between 1 and 10000), status text not null default 'new' check(status in ('new','read','archived')),
 created_at timestamptz not null default now()
);
create table public.request_status_history (
 id uuid primary key default gen_random_uuid(), request_id uuid not null references public.service_requests on delete restrict,
 old_status text not null, new_status text not null, changed_by uuid references auth.users on delete set null, created_at timestamptz not null default now()
);
create table public.notifications (
 id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade,
 message text not null, read_at timestamptz, created_at timestamptz not null default now()
);
create table public.visitor_sessions (id uuid primary key default gen_random_uuid(), visitor_hash text, started_at timestamptz not null default now(), ended_at timestamptz);
create table public.analytics_events (
 id bigint generated always as identity primary key, session_id uuid references public.visitor_sessions on delete set null,
 kind text not null check(kind in ('page_view','project_view')), page text, project_id text references public.projects on delete set null,
 created_at timestamptz not null default now()
);
create table public.analytics_daily (day date not null, metric text not null, value bigint not null check(value>=0), primary key(day,metric));
create table public.login_events (id bigint generated always as identity primary key, user_id uuid references auth.users on delete set null, created_at timestamptz not null default now());
create table public.audit_logs (id bigint generated always as identity primary key, actor_id uuid references auth.users on delete set null, action text not null, entity text not null, entity_id text, created_at timestamptz not null default now());
create index projects_public_order on public.projects(sort_order,id) where published;
create index services_public_order on public.services(sort_order,id) where published;
create index credentials_public_order on public.credentials(sort_order,id) where published;
create index skills_public_order on public.skills(sort_order,id) where published;
create index comments_project_status on public.comments(project_id,status,created_at desc);
create index comments_user on public.comments(user_id);
create index likes_project on public.project_likes(project_id);
create index reviews_status_date on public.reviews(status,created_at desc);
create index reviews_user on public.reviews(user_id);
create index requests_user_date on public.service_requests(user_id,created_at desc);
create index requests_service on public.service_requests(service_id);
create index requests_status_date on public.service_requests(status,created_at desc);
create index contacts_user on public.contact_messages(user_id);
create index history_request on public.request_status_history(request_id,created_at desc);
create index notifications_user on public.notifications(user_id,created_at desc);
create index analytics_date_kind on public.analytics_events(created_at,kind);
create index analytics_project_date on public.analytics_events(project_id,created_at);
create index analytics_session on public.analytics_events(session_id);
create index login_user_date on public.login_events(user_id,created_at desc);
create index audit_date on public.audit_logs(created_at desc);
create function public.touch_updated() returns trigger language plpgsql set search_path='' as $$ begin new.updated_at=now(); return new; end; $$;
create trigger projects_touch before update on public.projects for each row execute function public.touch_updated();
create trigger requests_touch before update on public.service_requests for each row execute function public.touch_updated();
create function public.record_request_status() returns trigger language plpgsql security definer set search_path='' as $$
begin if old.status is distinct from new.status then
 insert into public.request_status_history(request_id,old_status,new_status,changed_by) values(new.id,old.status,new.status,auth.uid());
end if; return new; end; $$;
create trigger request_status_change after update of status on public.service_requests for each row execute function public.record_request_status();
create function public.record_admin_change() returns trigger language plpgsql security definer set search_path='' as $$
declare entity_key text;
begin
 if public.is_admin() then
  if TG_OP='DELETE' then entity_key=to_jsonb(old)->>'id'; else entity_key=to_jsonb(new)->>'id'; end if;
  insert into public.audit_logs(actor_id,action,entity,entity_id) values(auth.uid(),TG_OP,TG_TABLE_NAME,entity_key);
 end if;
 if TG_OP='DELETE' then return old; else return new; end if;
end; $$;
revoke all on function public.record_request_status() from public;
revoke all on function public.record_admin_change() from public;
-- Explicit grants: do not rely on Supabase default privileges.
do $$ declare t text; begin
 foreach t in array array['profiles','user_roles','projects','services','credentials','skills','site_content','site_settings','media_files','project_images','comments','project_likes','reviews','service_requests','contact_messages','request_status_history','notifications','visitor_sessions','analytics_events','analytics_daily','login_events','audit_logs'] loop
  execute format('alter table public.%I enable row level security',t);
  execute format('revoke all on table public.%I from anon, authenticated',t);
 end loop;
 foreach t in array array['projects','services','credentials','skills','site_content'] loop
  execute format('grant select on public.%I to anon,authenticated',t);
  execute format('grant insert,update,delete on public.%I to authenticated',t);
  execute format('create policy public_read on public.%I for select using (published)',t);
  execute format('create policy admin_manage on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',t);
 end loop;
 foreach t in array array['projects','services','credentials','skills','site_content','site_settings','media_files','project_images','comments','reviews','service_requests','contact_messages'] loop
  execute format('create trigger harbi_audit after insert or update or delete on public.%I for each row execute function public.record_admin_change()',t);
 end loop;
 foreach t in array array['site_settings','media_files','project_images','notifications'] loop
  execute format('grant select,insert,update,delete on public.%I to authenticated',t);
  execute format('create policy admin_manage on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))',t);
 end loop;
 foreach t in array array['visitor_sessions','analytics_events','analytics_daily','login_events','audit_logs','request_status_history'] loop
  execute format('grant select on public.%I to authenticated',t);
  execute format('create policy admin_read on public.%I for select to authenticated using ((select public.is_admin()))',t);
 end loop;
end $$;
grant select on public.profiles, public.user_roles to authenticated;
grant update(display_name) on public.profiles to authenticated;
create policy profile_read on public.profiles for select to authenticated using(id=(select auth.uid()) or (select public.is_admin()));
create policy profile_update on public.profiles for update to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()));
create policy role_read on public.user_roles for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
-- No grants for modifying roles from application clients. Bootstrap via SQL editor only.
grant select on public.comments,public.reviews,public.project_likes,public.service_requests,public.contact_messages to authenticated;
grant insert(project_id,body,parent_id) on public.comments to authenticated;
grant insert(project_id),delete on public.project_likes to authenticated;
grant insert(display_name,body,rating) on public.reviews to authenticated;
grant insert(service_id,name,email,phone,subject,details) on public.service_requests to authenticated;
grant insert(name,email,body) on public.contact_messages to authenticated;
grant update(status) on public.comments,public.reviews,public.service_requests,public.contact_messages to authenticated;
create policy comment_read on public.comments for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
create policy comment_insert on public.comments for insert to authenticated with check(user_id=(select auth.uid()) and status='pending' and exists(select 1 from public.projects p where p.id=project_id and p.published));
create policy comment_admin_update on public.comments for update to authenticated using((select public.is_admin())) with check((select public.is_admin()));
create policy like_read on public.project_likes for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
create policy like_add on public.project_likes for insert to authenticated with check(user_id=(select auth.uid()) and exists(select 1 from public.projects p where p.id=project_id and p.published));
create policy like_remove on public.project_likes for delete to authenticated using(user_id=(select auth.uid()));
create policy review_read on public.reviews for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
create policy review_add on public.reviews for insert to authenticated with check(user_id=(select auth.uid()) and status='pending');
create policy review_admin_update on public.reviews for update to authenticated using((select public.is_admin())) with check((select public.is_admin()));
create policy request_read on public.service_requests for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
create policy request_add on public.service_requests for insert to authenticated with check(user_id=(select auth.uid()) and status='new' and (service_id is null or exists(select 1 from public.services s where s.id=service_id and s.published)));
create policy request_admin_update on public.service_requests for update to authenticated using((select public.is_admin())) with check((select public.is_admin()));
create policy contact_read on public.contact_messages for select to authenticated using(user_id=(select auth.uid()) or (select public.is_admin()));
create policy contact_add on public.contact_messages for insert to authenticated with check(user_id=(select auth.uid()) and status='new');
create policy contact_admin_update on public.contact_messages for update to authenticated using((select public.is_admin())) with check((select public.is_admin()));
create policy notification_read on public.notifications for select to authenticated using(user_id=(select auth.uid()));
-- Public feedback is deliberately projected without user UUID or private fields.
create function public.published_reviews(p_limit int default 30, p_offset int default 0)
returns table(id uuid,display_name text,body text,rating int,created_at timestamptz) language sql stable security definer set search_path='' as $$
 select r.id,r.display_name,r.body,r.rating,r.created_at from public.reviews r where r.status='approved' order by r.created_at desc,r.id limit greatest(1,least(coalesce(p_limit,30),100)) offset greatest(0,least(coalesce(p_offset,0),10000)); $$;
create function public.published_comments(p_project text,p_limit int default 30,p_offset int default 0)
returns table(id uuid,parent_id uuid,body text,created_at timestamptz) language sql stable security definer set search_path='' as $$
 select c.id,c.parent_id,c.body,c.created_at from public.comments c join public.projects p on p.id=c.project_id where p.published and c.project_id=p_project and c.status='approved' order by c.created_at desc,c.id limit greatest(1,least(coalesce(p_limit,30),100)) offset greatest(0,least(coalesce(p_offset,0),10000)); $$;
create function public.project_like_count(p_project text) returns bigint language sql stable security definer set search_path='' as $$
 select count(*) from public.project_likes l join public.projects p on p.id=l.project_id where p.published and l.project_id=p_project; $$;
revoke all on function public.published_reviews(int,int), public.published_comments(text,int,int),public.project_like_count(text) from public;
grant execute on function public.published_reviews(int,int),public.published_comments(text,int,int),public.project_like_count(text) to anon,authenticated;
-- Private storage, access only for administrators. Public assets remain bundled until phase 2.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('harbi-media','harbi-media',false,10485760,array['image/png','image/jpeg','image/webp','application/pdf']) on conflict(id) do nothing;
create policy harbi_media_admin_read on storage.objects for select to authenticated using(bucket_id='harbi-media' and (select public.is_admin()));
create policy harbi_media_admin_insert on storage.objects for insert to authenticated with check(bucket_id='harbi-media' and (select public.is_admin()));
create policy harbi_media_admin_delete on storage.objects for delete to authenticated using(bucket_id='harbi-media' and (select public.is_admin()));
commit;
