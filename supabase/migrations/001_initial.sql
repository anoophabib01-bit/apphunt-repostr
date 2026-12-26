-- Repostr: AI Video Repurposing Tables

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Video projects table
create table public.video_projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  source_url text,
  title text not null,
  status text not null default 'processing',
  total_duration integer,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.video_projects enable row level security;

create policy "Users can view own projects" on public.video_projects
  for select using (auth.uid() = user_id);
create policy "Users can insert own projects" on public.video_projects
  for insert with check (auth.uid() = user_id);
create policy "Users can update own projects" on public.video_projects
  for update using (auth.uid() = user_id);
create policy "Users can delete own projects" on public.video_projects
  for delete using (auth.uid() = user_id);

create index idx_video_projects_user_id on public.video_projects(user_id);

-- Clips table
create table public.clips (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.video_projects on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  caption text,
  duration_start integer not null,
  duration_end integer not null,
  platform text not null default 'tiktok',
  status text not null default 'ready',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.clips enable row level security;

create policy "Users can view own clips" on public.clips
  for select using (auth.uid() = user_id);
create policy "Users can insert own clips" on public.clips
  for insert with check (auth.uid() = user_id);
create policy "Users can update own clips" on public.clips
  for update using (auth.uid() = user_id);
create policy "Users can delete own clips" on public.clips
  for delete using (auth.uid() = user_id);

create index idx_clips_project_id on public.clips(project_id);
create index idx_clips_user_id on public.clips(user_id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
