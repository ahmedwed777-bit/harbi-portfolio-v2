-- Read-only queries; execute after all five migrations in Supabase SQL Editor.
-- Not executed in authoring environment. Review results and run multi-user tests in docs/PHASE1_AR.md.
select tablename,rowsecurity from pg_tables where schemaname='public' and tablename in ('profiles','user_roles','projects','services','credentials','skills','site_content','site_settings','media_files','project_images','comments','project_likes','reviews','service_requests','contact_messages','request_status_history','notifications','visitor_sessions','analytics_events','analytics_daily','login_events','audit_logs') order by tablename;
-- Expected: 22 rows, all rowsecurity=true.
select tablename,policyname,roles,cmd from pg_policies where schemaname='public' order by tablename,policyname;
select count(*) as projects from public.projects;
select count(*) as services from public.services;
select count(*) as credentials from public.credentials;
select count(*) as skills from public.skills;
select count(*) as site_content from public.site_content;
-- On fresh development DB, expected 2,3,1,7,36 respectively.
select id,public,file_size_limit,allowed_mime_types from storage.buckets where id='harbi-media';
-- Expected public=false, size=10485760.
select has_table_privilege('authenticated','public.user_roles','UPDATE') as customer_can_update_role, has_table_privilege('anon','public.service_requests','SELECT') as guest_can_read_requests;
-- Both expected false.
select has_function_privilege('anon','public.submit_guest_inquiry(text,text,text,text,text,text,text,text,text,text,text[])','EXECUTE') as guest_submit_rpc;
-- Expected true.
