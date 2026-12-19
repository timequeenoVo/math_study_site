-- ============================================================================
-- 东京大学（精密工学）& 东北大学（ロボティクス）修士数学学习网站
-- Supabase 数据库表结构 + user_id 字段 + 严格 RLS 行级权限隔离策略
--
-- 使用方式：
--   在 Supabase Dashboard -> SQL Editor 中粘贴本脚本并点击 Run 执行。
-- 安全保证：
--   1. 所有业务数据表均包含 `user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE`
--   2. 所有表均启用并强制执行 Row Level Security (RLS)
--   3. 所有 SELECT / INSERT / UPDATE / DELETE 策略均校验 `(SELECT auth.uid()) = user_id`
--      确保每个已登录用户只能读取、插入、修改和删除自己的记录，无法越权访问他人数据。
-- ============================================================================

-- 通用 updated_at 自动更新触发器函数
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. user_profiles：用户个人资料与界面偏好
-- ============================================================================
create table if not exists public.user_profiles (
  user_id      uuid primary key references auth.users(id) on delete cascade default auth.uid(),
  display_name text not null default '',
  target_exam  text not null default '东大精密工学 & 东北大机器人',
  theme        text not null default 'light' check (theme in ('light', 'dark')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists trg_user_profiles_updated_at on public.user_profiles;
create trigger trg_user_profiles_updated_at
  before update on public.user_profiles
  for each row execute function public.set_updated_at();

alter table public.user_profiles enable row level security;
alter table public.user_profiles force row level security;

drop policy if exists "user_profiles_select_own" on public.user_profiles;
create policy "user_profiles_select_own"
  on public.user_profiles for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "user_profiles_insert_own" on public.user_profiles;
create policy "user_profiles_insert_own"
  on public.user_profiles for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_profiles_update_own" on public.user_profiles;
create policy "user_profiles_update_own"
  on public.user_profiles for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "user_profiles_delete_own" on public.user_profiles;
create policy "user_profiles_delete_own"
  on public.user_profiles for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- 注册新用户时自动初始化 user_profiles 记录
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_profiles (user_id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- 2. problem_records：题目刷题状态（已掌握 / 错题待复习）、收藏与个人笔记
-- ============================================================================
create table if not exists public.problem_records (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade default auth.uid(),
  problem_id  text not null,
  status      text not null default '' check (status in ('', 'done', 'review')),
  bookmarked  boolean not null default false,
  note        text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint problem_records_user_problem_unique unique (user_id, problem_id)
);

create index if not exists idx_problem_records_user_id on public.problem_records(user_id);
create index if not exists idx_problem_records_user_status on public.problem_records(user_id, status);

drop trigger if exists trg_problem_records_updated_at on public.problem_records;
create trigger trg_problem_records_updated_at
  before update on public.problem_records
  for each row execute function public.set_updated_at();

alter table public.problem_records enable row level security;
alter table public.problem_records force row level security;

drop policy if exists "problem_records_select_own" on public.problem_records;
create policy "problem_records_select_own"
  on public.problem_records for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "problem_records_insert_own" on public.problem_records;
create policy "problem_records_insert_own"
  on public.problem_records for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "problem_records_update_own" on public.problem_records;
create policy "problem_records_update_own"
  on public.problem_records for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "problem_records_delete_own" on public.problem_records;
create policy "problem_records_delete_own"
  on public.problem_records for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 3. knowledge_progress：《数学 I & II》知识点掌握进度
-- ============================================================================
create table if not exists public.knowledge_progress (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade default auth.uid(),
  kp_key      text not null,
  mastered    boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint knowledge_progress_user_kp_unique unique (user_id, kp_key)
);

create index if not exists idx_knowledge_progress_user_id on public.knowledge_progress(user_id);

drop trigger if exists trg_knowledge_progress_updated_at on public.knowledge_progress;
create trigger trg_knowledge_progress_updated_at
  before update on public.knowledge_progress
  for each row execute function public.set_updated_at();

alter table public.knowledge_progress enable row level security;
alter table public.knowledge_progress force row level security;

drop policy if exists "knowledge_progress_select_own" on public.knowledge_progress;
create policy "knowledge_progress_select_own"
  on public.knowledge_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "knowledge_progress_insert_own" on public.knowledge_progress;
create policy "knowledge_progress_insert_own"
  on public.knowledge_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "knowledge_progress_update_own" on public.knowledge_progress;
create policy "knowledge_progress_update_own"
  on public.knowledge_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "knowledge_progress_delete_own" on public.knowledge_progress;
create policy "knowledge_progress_delete_own"
  on public.knowledge_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 4. roadmap_progress：四阶段备考路线图勾选进度
-- ============================================================================
create table if not exists public.roadmap_progress (
  id               bigint generated always as identity primary key,
  user_id          uuid not null references auth.users(id) on delete cascade default auth.uid(),
  roadmap_item_id  text not null,
  completed        boolean not null default false,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint roadmap_progress_user_item_unique unique (user_id, roadmap_item_id)
);

create index if not exists idx_roadmap_progress_user_id on public.roadmap_progress(user_id);

drop trigger if exists trg_roadmap_progress_updated_at on public.roadmap_progress;
create trigger trg_roadmap_progress_updated_at
  before update on public.roadmap_progress
  for each row execute function public.set_updated_at();

alter table public.roadmap_progress enable row level security;
alter table public.roadmap_progress force row level security;

drop policy if exists "roadmap_progress_select_own" on public.roadmap_progress;
create policy "roadmap_progress_select_own"
  on public.roadmap_progress for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "roadmap_progress_insert_own" on public.roadmap_progress;
create policy "roadmap_progress_insert_own"
  on public.roadmap_progress for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "roadmap_progress_update_own" on public.roadmap_progress;
create policy "roadmap_progress_update_own"
  on public.roadmap_progress for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "roadmap_progress_delete_own" on public.roadmap_progress;
create policy "roadmap_progress_delete_own"
  on public.roadmap_progress for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 5. study_sessions：限时刷题计时日志
-- ============================================================================
create table if not exists public.study_sessions (
  id                bigint generated always as identity primary key,
  user_id           uuid not null references auth.users(id) on delete cascade default auth.uid(),
  problem_id        text not null default '',
  duration_seconds  integer not null check (duration_seconds > 0),
  created_at        timestamptz not null default now()
);

create index if not exists idx_study_sessions_user_id on public.study_sessions(user_id);

alter table public.study_sessions enable row level security;
alter table public.study_sessions force row level security;

drop policy if exists "study_sessions_select_own" on public.study_sessions;
create policy "study_sessions_select_own"
  on public.study_sessions for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "study_sessions_insert_own" on public.study_sessions;
create policy "study_sessions_insert_own"
  on public.study_sessions for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "study_sessions_update_own" on public.study_sessions;
create policy "study_sessions_update_own"
  on public.study_sessions for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "study_sessions_delete_own" on public.study_sessions;
create policy "study_sessions_delete_own"
  on public.study_sessions for delete
  to authenticated
  using ((select auth.uid()) = user_id);

-- ============================================================================
-- 权限收口：禁止匿名角色（anon）直接读写任何业务表，仅允许 authenticated 经 RLS 访问
-- ============================================================================
revoke all on public.user_profiles      from anon;
revoke all on public.problem_records    from anon;
revoke all on public.knowledge_progress from anon;
revoke all on public.roadmap_progress   from anon;
revoke all on public.study_sessions     from anon;

grant select, insert, update, delete on public.user_profiles      to authenticated;
grant select, insert, update, delete on public.problem_records    to authenticated;
grant select, insert, update, delete on public.knowledge_progress to authenticated;
grant select, insert, update, delete on public.roadmap_progress   to authenticated;
grant select, insert, update, delete on public.study_sessions     to authenticated;
grant usage, select on all sequences in schema public to authenticated;
