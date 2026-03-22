-- Add equipment access and injury limitations to user profiles
alter table public.user_profiles
add column if not exists equipment_access text not null default 'Full Gym',
add column if not exists limitations text[] not null default '{}';
