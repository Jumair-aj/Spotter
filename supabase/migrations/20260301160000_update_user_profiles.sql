-- Update user_profiles with onboarding fields
alter table public.user_profiles 
add column if not exists full_name text,
add column if not exists location text,
add column if not exists gym_routine text,
add column if not exists gym_time text;

-- Add a column to track if onboarding is complete
alter table public.user_profiles 
add column if not exists onboarding_completed boolean not null default false;
