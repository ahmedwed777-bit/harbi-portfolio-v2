begin;
-- Keep prior migration history unchanged. Public replies require an approved parent.
create or replace function public.published_comments(p_project text,p_limit int default 30,p_offset int default 0)
returns table(id uuid,parent_id uuid,body text,created_at timestamptz) language sql stable security definer set search_path='' as $$
 select c.id,c.parent_id,c.body,c.created_at from public.comments c join public.projects p on p.id=c.project_id
 where p.published and c.project_id=p_project and c.status='approved'
 and (c.parent_id is null or exists(select 1 from public.comments parent where parent.id=c.parent_id and parent.project_id=c.project_id and parent.status='approved'))
 order by c.created_at desc,c.id limit greatest(1,least(coalesce(p_limit,30),100)) offset greatest(0,least(coalesce(p_offset,0),10000));
$$;
revoke all on function public.published_comments(text,int,int) from public;
grant execute on function public.published_comments(text,int,int) to anon,authenticated;
-- Indexes for period summaries; verify with EXPLAIN on real data before adding more.
create index if not exists harbi_profiles_created on public.profiles(created_at);
create index if not exists harbi_comments_created on public.comments(created_at);
create index if not exists harbi_likes_created on public.project_likes(created_at);
create index if not exists harbi_requests_created on public.service_requests(created_at);
create index if not exists harbi_sessions_started on public.visitor_sessions(started_at);
commit;
