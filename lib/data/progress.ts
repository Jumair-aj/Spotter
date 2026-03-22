import { createClient } from '@/lib/supabase/server'
import { subDays, format, startOfWeek, endOfWeek } from 'date-fns'

export interface MuscleGroupStat {
    muscle_group: string
    count: number
    volume: number
}

export interface PersonalRecord {
    exercise_name: string
    weight: number
    reps: number
    date: string
}

export interface WeeklyFrequency {
    week_start: string
    count: number
}

export interface ProgressData {
    totalWorkouts: number
    totalVolume: number
    totalSets: number
    muscleGroups: MuscleGroupStat[]
    personalRecords: PersonalRecord[]
    weeklyFrequency: WeeklyFrequency[]
    currentStreak: number
    longestStreak: number
    avgWorkoutsPerWeek: number
    avgDuration: number
    recentWorkouts: {
        id: string
        date: string
        duration: number | null
        muscles: string[]
        volume: number
        exerciseCount: number
    }[]
}

export async function getProgressData(): Promise<ProgressData | null> {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return null

    // 1. Fetch Pre-calculated Stats
    const { data: stats } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', user.id)
        .single()

    // 2. Fetch Recent Workouts (Last 10) - Keeping this dynamic for now
    const { data: workouts } = await supabase
        .from('workouts')
        .select(`
            id,
            date,
            status,
            duration,
            workout_exercises (
                exercises (muscle_group),
                sets (reps, weight, completed)
            )
        `)
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('date', { ascending: false })
        .limit(10)

    const recentWorkouts = workouts?.map(w => {
        const muscles = new Set<string>()
        let volume = 0
        let exerciseCount = 0

        for (const we of w.workout_exercises ?? []) {
            exerciseCount++
            const exercise = we.exercises as any
            if (exercise?.muscle_group) muscles.add(exercise.muscle_group)
            for (const s of we.sets ?? []) {
                if (s.completed) volume += (s.reps ?? 0) * (s.weight ?? 0)
            }
        }

        return {
            id: w.id,
            date: w.date,
            duration: w.duration,
            muscles: Array.from(muscles),
            volume,
            exerciseCount,
        }
    }) || []

    const p = stats?.progress_data || {}

    return {
        totalWorkouts: p.total_workouts || 0,
        totalVolume: p.total_volume || 0,
        totalSets: p.total_sets || 0,
        muscleGroups: p.muscle_groups || [],
        personalRecords: p.personal_records || [],
        weeklyFrequency: [], // Optional: can be added to stats if needed
        currentStreak: stats?.dashboard_data?.streak_current || 0,
        longestStreak: p.longest_streak || 0,
        avgWorkoutsPerWeek: p.avg_workouts_per_week || 0,
        avgDuration: p.avg_duration || 0,
        recentWorkouts,
    }
}
