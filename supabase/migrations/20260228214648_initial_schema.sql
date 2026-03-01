-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 1. User Profiles
create table public.user_profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  goal text not null default 'Build Muscle',
  experience_level text not null default 'Beginner',
  weekly_frequency integer not null default 3,
  session_duration integer not null default 60,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.user_profiles enable row level security;
create policy "Users can view their own profile." on public.user_profiles for select using (auth.uid() = id);
create policy "Users can update their own profile." on public.user_profiles for update using (auth.uid() = id);
create policy "Users can insert their own profile." on public.user_profiles for insert with check (auth.uid() = id);

-- 2. Exercises (Global Library)
create table public.exercises (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  muscle_group text not null,
  equipment text,
  difficulty text not null default 'Beginner',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.exercises enable row level security;
create policy "Anyone can view exercises." on public.exercises for select using (true); -- Read-only public reference

-- 3. Workouts
create table public.workouts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.user_profiles(id) on delete cascade not null,
  date date not null default current_date,
  status text not null default 'draft', -- draft, active, completed
  duration integer, -- in seconds
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.workouts enable row level security;
create policy "Users can manage their own workouts." on public.workouts for all using (auth.uid() = user_id);

-- 4. Workout Exercises (Mapping exercises to a specific workout instance)
create table public.workout_exercises (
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
-- Since workout_id is linked to workouts, and workouts are linked to user_id, 
-- we enforce RLS by checking if the workout belongs to the user.
create policy "Users can manage exercises within their workouts." on public.workout_exercises 
  for all using (
    exists (
      select 1 from public.workouts w 
      where w.id = workout_id and w.user_id = auth.uid()
    )
  );

-- 5. Sets (Logging individual sets)
create table public.sets (
  id uuid primary key default uuid_generate_v4(),
  workout_exercise_id uuid references public.workout_exercises(id) on delete cascade not null,
  reps integer not null,
  weight numeric not null,
  completed boolean not null default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.sets enable row level security;
create policy "Users can manage their own sets." on public.sets 
  for all using (
    exists (
      select 1 from public.workout_exercises we
      join public.workouts w on we.workout_id = w.id
      where we.id = workout_exercise_id and w.user_id = auth.uid()
    )
  );

-- 6. Streaks
create table public.streaks (
  user_id uuid references public.user_profiles(id) on delete cascade primary key,
  current integer not null default 0,
  longest integer not null default 0,
  last_workout date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.streaks enable row level security;
create policy "Users can view and update their own streaks." on public.streaks for all using (auth.uid() = user_id);

-- 7. AI Messages
create table public.ai_messages (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.user_profiles(id) on delete cascade not null,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.ai_messages enable row level security;
create policy "Users can manage their own AI messages." on public.ai_messages for all using (auth.uid() = user_id);
