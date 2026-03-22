-- Run in Supabase SQL Editor if `workout_exercises` is missing or broken.
-- Requires `workouts`, `exercises`, and extension uuid-ossp (or use gen_random_uuid()).

create extension if not exists "uuid-ossp";

create table if not exists public.workout_exercises (
  id uuid primary key default uuid_generate_v4(),
  workout_id uuid references public.workouts(id) on delete cascade not null,
  exercise_id uuid references public.exercises(id) on delete restrict not null,
  target_sets integer not null,
  target_reps integer not null,
  suggested_weight numeric,
  order_index integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.workout_exercises enable row level security;

drop policy if exists "Users can manage exercises within their workouts." on public.workout_exercises;

create policy "Users can manage exercises within their workouts." on public.workout_exercises
  for all using (
    exists (
      select 1 from public.workouts w
      where w.id = workout_id and w.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.workouts w
      where w.id = workout_id and w.user_id = auth.uid()
    )
  );
