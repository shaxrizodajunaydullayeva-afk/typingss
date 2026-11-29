create table if not exists public.typemaster_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Typist' check (char_length(display_name) between 1 and 24),
  updated_at timestamptz not null default now()
);

create table if not exists public.typemaster_tests (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  mode text not null,
  language text not null,
  duration_seconds integer not null check (duration_seconds >= 0),
  wpm integer not null check (wpm >= 0),
  raw_wpm integer not null check (raw_wpm >= 0),
  accuracy numeric(5,2) not null check (accuracy between 0 and 100),
  correct_chars integer not null check (correct_chars >= 0),
  incorrect_chars integer not null check (incorrect_chars >= 0),
  extra_chars integer not null check (extra_chars >= 0),
  missed_chars integer not null check (missed_chars >= 0),
  consistency numeric(5,2) not null check (consistency between 0 and 100),
  reaction_ms numeric(10,2) not null check (reaction_ms >= 0),
  words_typed integer not null check (words_typed >= 0)
);

create index if not exists typemaster_tests_user_created_idx
  on public.typemaster_tests (user_id, created_at desc);

alter table public.typemaster_profiles enable row level security;
alter table public.typemaster_tests enable row level security;

drop policy if exists "Users read their own TYPEMASTER profile" on public.typemaster_profiles;
create policy "Users read their own TYPEMASTER profile"
  on public.typemaster_profiles for select to authenticated
  using (auth.uid() = id);

drop policy if exists "Users create their own TYPEMASTER profile" on public.typemaster_profiles;
create policy "Users create their own TYPEMASTER profile"
  on public.typemaster_profiles for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists "Users update their own TYPEMASTER profile" on public.typemaster_profiles;
create policy "Users update their own TYPEMASTER profile"
  on public.typemaster_profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Users read their own TYPEMASTER tests" on public.typemaster_tests;
create policy "Users read their own TYPEMASTER tests"
  on public.typemaster_tests for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users create their own TYPEMASTER tests" on public.typemaster_tests;
create policy "Users create their own TYPEMASTER tests"
  on public.typemaster_tests for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users update their own TYPEMASTER tests" on public.typemaster_tests;
create policy "Users update their own TYPEMASTER tests"
  on public.typemaster_tests for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant select, insert, update on public.typemaster_profiles to authenticated;
grant select, insert, update on public.typemaster_tests to authenticated;
