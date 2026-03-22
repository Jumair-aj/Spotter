-- Migration: Add user_stats table and refresh logic
create table if not exists public.user_stats (
  user_id uuid references public.user_profiles(id) on delete cascade primary key,
  dashboard_data jsonb default '{}'::jsonb not null,
  progress_data jsonb default '{}'::jsonb not null,
  last_refreshed timestamp with time zone default now() not null
);

alter table public.user_stats enable row level security;
create policy "Users can view their own stats." on public.user_stats for select using (auth.uid() = user_id);

-- Function to refresh user stats
create or replace function public.refresh_all_user_stats(u_id uuid)
returns void as $$
declare
  v_dashboard jsonb;
  v_progress jsonb;
  v_streak_current int;
  v_streak_longest int;
  v_last_workout_date date;
  v_total_workouts int;
  v_total_volume numeric := 0;
  v_total_sets int := 0;
  v_recovery int;
  v_momentum text;
  v_workouts_this_week int;
  v_target_per_week int;
  v_avg_duration int;
  v_vol_history jsonb;
  v_muscle_stats jsonb;
  v_prs jsonb;
begin
  -- 1. Get Streak & Profile Info
  select current, longest, last_workout into v_streak_current, v_streak_longest, v_last_workout_date
  from public.streaks where user_id = u_id;
  
  select weekly_frequency into v_target_per_week
  from public.user_profiles where id = u_id;

  -- 2. Calculate Totals & Recovery
  select count(*), coalesce(avg(duration), 0) / 60
  into v_total_workouts, v_avg_duration
  from public.workouts where user_id = u_id and status = 'completed';

  if v_last_workout_date is not null then
    v_recovery := least(100, floor((extract(epoch from (now() - v_last_workout_date)) / 3600) / 48 * 100));
  else
    v_recovery := 100;
  end if;

  -- 3. Calculate Volume (Total)
  select coalesce(sum(s.reps * s.weight), 0), count(s.id)
  into v_total_volume, v_total_sets
  from public.sets s
  join public.workout_exercises we on s.workout_exercise_id = we.id
  join public.workouts w on we.workout_id = w.id
  where w.user_id = u_id and w.status = 'completed';

  -- 4. Calculate 7-Day Volume History
  select jsonb_agg(d) into v_vol_history
  from (
    select w.date, coalesce(sum(s.reps * s.weight), 0) as volume
    from public.workouts w
    left join public.workout_exercises we on w.id = we.workout_id
    left join public.sets s on we.id = s.workout_exercise_id
    where w.user_id = u_id 
      and w.status = 'completed'
      and w.date >= current_date - interval '7 days'
    group by w.date
    order by w.date asc
  ) d;

  -- 5. Calculate Muscle Group Stats
  select jsonb_agg(ms) into v_muscle_stats
  from (
    select e.muscle_group, count(s.id) as count, coalesce(sum(s.reps * s.weight), 0) as volume
    from public.sets s
    join public.workout_exercises we on s.workout_exercise_id = we.id
    join public.exercises e on we.exercise_id = e.id
    join public.workouts w on we.workout_id = w.id
    where w.user_id = u_id and w.status = 'completed'
    group by e.muscle_group
    order by volume desc
  ) ms;

  -- 6. Calculate Top PRS
  select jsonb_agg(p) into v_prs
  from (
    select e.name as exercise_name, max(s.weight) as weight, max(s.reps) as reps, max(w.date) as date
    from public.sets s
    join public.workout_exercises we on s.workout_exercise_id = we.id
    join public.exercises e on we.exercise_id = e.id
    join public.workouts w on we.workout_id = w.id
    where w.user_id = u_id and w.status = 'completed'
    group by e.name
    order by weight desc
    limit 5
  ) p;

  -- 7. Calculate Momentum
  select count(*) into v_workouts_this_week
  from public.workouts 
  where user_id = u_id 
    and status = 'completed' 
    and date >= current_date - interval '7 days';
    
  if v_target_per_week > 0 then
    if (v_workouts_this_week::float / v_target_per_week) >= 0.8 then v_momentum := 'rising';
    elsif (v_workouts_this_week::float / v_target_per_week) >= 0.4 then v_momentum := 'steady';
    else v_momentum := 'declining';
    end if;
  else
    v_momentum := 'steady';
  end if;

  -- 8. Construct JSON Blobs
  v_dashboard := jsonb_build_object(
    'recovery', v_recovery,
    'momentum', v_momentum,
    'workouts_this_week', v_workouts_this_week,
    'target_per_week', v_target_per_week,
    'streak_current', coalesce(v_streak_current, 0),
    'volume_history', coalesce(v_vol_history, '[]'::jsonb),
    'last_workout', v_last_workout_date
  );

  v_progress := jsonb_build_object(
    'total_workouts', v_total_workouts,
    'total_volume', v_total_volume,
    'total_sets', v_total_sets,
    'avg_duration', v_avg_duration,
    'longest_streak', coalesce(v_streak_longest, 0),
    'muscle_groups', coalesce(v_muscle_stats, '[]'::jsonb),
    'personal_records', coalesce(v_prs, '[]'::jsonb)
  );

  -- 9. Upsert into user_stats
  insert into public.user_stats (user_id, dashboard_data, progress_data, last_refreshed)
  values (u_id, v_dashboard, v_progress, now())
  on conflict (user_id) do update set
    dashboard_data = excluded.dashboard_data,
    progress_data = excluded.progress_data,
    last_refreshed = excluded.last_refreshed;
end;
$$ language plpgsql security definer;

-- Trigger function
create or replace function public.on_workout_change_refresh_stats()
returns trigger as $$
begin
  if (TG_OP = 'INSERT' or TG_OP = 'UPDATE') then
    perform public.refresh_all_user_stats(new.user_id);
  elsif (TG_OP = 'DELETE') then
    perform public.refresh_all_user_stats(old.user_id);
  end if;
  return null;
end;
$$ language plpgsql security definer;

-- Triggers
drop trigger if exists workout_stats_refresh on public.workouts;
create trigger workout_stats_refresh
after insert or update or delete on public.workouts
for each row execute function public.on_workout_change_refresh_stats();
