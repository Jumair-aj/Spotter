import type { SupabaseClient } from '@supabase/supabase-js'
import { differenceInHours, format, subDays } from 'date-fns'

export type Momentum = 'rising' | 'steady' | 'declining'

export interface DashboardVolumeDay {
    date: string
    volume: number
}

export interface DashboardAnalytics {
    recovery: number
    momentum: Momentum
    workouts_this_week: number
    target_per_week: number
    streak_current: number
    volume_history: DashboardVolumeDay[]
    /** Last completed workout date (yyyy-MM-dd), for AI context */
    last_workout: string | null
}

type ProfileRow = {
    weekly_frequency?: number | null
}

/**
 * Derives dashboard metrics from live workout / streak / profile data
 * (same rules as `refresh_all_user_stats` in the DB migration).
 */
export async function computeDashboardAnalytics(
    supabase: SupabaseClient,
    userId: string,
    profile: ProfileRow | null
): Promise<DashboardAnalytics> {
    const targetPerWeek = Math.max(1, profile?.weekly_frequency ?? 3)

    const startDate = format(subDays(new Date(), 6), 'yyyy-MM-dd')
    const endDate = format(new Date(), 'yyyy-MM-dd')

    const [{ data: streakRow }, { data: workoutsInRange }] = await Promise.all([
        supabase.from('streaks').select('current, last_workout').eq('user_id', userId).maybeSingle(),
        supabase
            .from('workouts')
            .select(`
                id,
                date,
                workout_exercises (
                    sets (reps, weight, completed)
                )
            `)
            .eq('user_id', userId)
            .eq('status', 'completed')
            .gte('date', startDate)
            .lte('date', endDate),
    ])

    const { data: lastCompleted } = await supabase
        .from('workouts')
        .select('date')
        .eq('user_id', userId)
        .eq('status', 'completed')
        .order('date', { ascending: false })
        .limit(1)
        .maybeSingle()

    const lastWorkoutDate = streakRow?.last_workout ?? lastCompleted?.date ?? null

    const recovery = computeRecovery(lastWorkoutDate)

    const workoutsThisWeek = workoutsInRange?.length ?? 0
    const momentum = computeMomentum(workoutsThisWeek, targetPerWeek)

    const volumeByDate = new Map<string, number>()
    for (let i = 0; i < 7; i++) {
        volumeByDate.set(format(subDays(new Date(), 6 - i), 'yyyy-MM-dd'), 0)
    }

    for (const w of workoutsInRange ?? []) {
        const d = w.date as string
        let vol = 0
        for (const we of w.workout_exercises ?? []) {
            for (const s of we.sets ?? []) {
                if (s.completed) {
                    vol += (Number(s.reps) || 0) * (Number(s.weight) || 0)
                }
            }
        }
        volumeByDate.set(d, (volumeByDate.get(d) ?? 0) + vol)
    }

    const volume_history: DashboardVolumeDay[] = []
    for (let i = 0; i < 7; i++) {
        const d = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
        volume_history.push({ date: d, volume: volumeByDate.get(d) ?? 0 })
    }

    return {
        recovery,
        momentum,
        workouts_this_week: workoutsThisWeek,
        target_per_week: targetPerWeek,
        streak_current: streakRow?.current ?? 0,
        volume_history,
        last_workout: lastWorkoutDate,
    }
}

function computeRecovery(lastWorkoutDate: string | null): number {
    if (!lastWorkoutDate) return 100
    const last = new Date(`${lastWorkoutDate}T00:00:00`)
    const hours = Math.max(0, differenceInHours(new Date(), last))
    return Math.min(100, Math.floor((hours / 48) * 100))
}

function computeMomentum(workoutsThisWeek: number, targetPerWeek: number): Momentum {
    if (targetPerWeek <= 0) return 'steady'
    const ratio = workoutsThisWeek / targetPerWeek
    if (ratio >= 0.8) return 'rising'
    if (ratio >= 0.4) return 'steady'
    return 'declining'
}
