create table public.newsletter_subscribers(email text primary key check(length(email)<=254),created_at timestamptz default now() not null);
create table public.fraud_reports(id uuid primary key default gen_random_uuid(),owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,category text not null check(length(category) between 1 and 80),created_at timestamptz default now() not null);
create index fraud_reports_owner on public.fraud_reports(owner_id);
create table public.community_posts(id uuid primary key default gen_random_uuid(),author_id uuid not null default auth.uid() references auth.users(id) on delete cascade,body text not null check(length(body) between 1 and 1000),approved boolean not null default false,created_at timestamptz default now() not null);
create index community_author on public.community_posts(author_id);
create table public.usage_windows(bucket text primary key,hits int not null);
alter table public.usage_windows enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.fraud_reports enable row level security;
alter table public.community_posts enable row level security;
revoke all on public.usage_windows, public.newsletter_subscribers, public.fraud_reports, public.community_posts from public,anon,authenticated;
grant all on public.usage_windows,public.newsletter_subscribers,public.fraud_reports,public.community_posts to service_role;
grant insert(category),select on public.fraud_reports to authenticated;
grant insert(body),select on public.community_posts to authenticated;
create policy own_reports on public.fraud_reports for select to authenticated using ((select auth.uid())=owner_id);
create policy submit_report on public.fraud_reports for insert to authenticated with check ((select auth.uid())=owner_id);
create policy view_posts on public.community_posts for select to authenticated using (approved or (select auth.uid())=author_id);
create policy submit_post on public.community_posts for insert to authenticated with check (not approved and (select auth.uid())=author_id);
create function public.reserve_request(kind text) returns boolean language plpgsql set search_path='' as $$
declare n int;
begin
 if kind not in ('ai','signup') then return false; end if;
 insert into public.usage_windows as w values(kind||':'||floor(extract(epoch from now())/3600)::text,1)
 on conflict(bucket) do update set hits=w.hits+1 where w.hits<60 returning hits into n;
 return n is not null;
end $$;
revoke all on function public.reserve_request(text) from public,anon,authenticated;
grant execute on function public.reserve_request(text) to service_role;
