import { createClient } from '@/lib/supabase/server'
import { format, differenceInHours } from 'date-fns'
import { computeDashboardAnalytics } from '@/lib/data/dashboard-analytics'

export interface AIInsight {
    message: string
    type: 'push' | 'recover' | 'streak' | 'start'
}

export async function getDashboardData() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return null

    const { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    const analytics = await computeDashboardAnalytics(supabase, user.id, profile)

    // 4. Fetch Today's Active or Completed Workout (Keep for Hero)
    const { data: todayWorkout } = await supabase
        .from('workouts')
        .select(`
            *,
            workout_exercises (
                id,
                exercise_id,
                target_sets,
                target_reps,
                exercises (name, muscle_group)
            )
        `)
        .eq('user_id', user.id)
        .eq('date', format(new Date(), 'yyyy-MM-dd'))
        .maybeSingle()

    const lastWorkoutDate = analytics.last_workout
        ? new Date(`${analytics.last_workout}T12:00:00`)
        : null
    const hoursSinceLastWorkout = lastWorkoutDate
        ? differenceInHours(new Date(), lastWorkoutDate)
        : null

    const aiInsight = computeAIInsight({
        recovery: analytics.recovery,
        momentum: analytics.momentum,
        streak: analytics.streak_current,
        hoursSinceLastWorkout,
        todayDone: todayWorkout?.status === 'completed',
        goal: profile?.goal ?? 'Build Muscle',
    })

    return {
        profile,
        streak: { current: analytics.streak_current },
        volumeHistory: analytics.volume_history,
        todayWorkout,
        aiInsight,
        recovery: analytics.recovery,
        momentum: analytics.momentum,
        workoutsThisWeek: analytics.workouts_this_week,
        targetPerWeek: analytics.target_per_week,
    }
}

function computeAIInsight(ctx: {
    recovery: number
    momentum: 'rising' | 'steady' | 'declining'
    streak: number
    hoursSinceLastWorkout: number | null
    todayDone: boolean
    goal: string
}): AIInsight {
    if (ctx.todayDone) {
        return { message: 'Great session today. Recovery starts now.', type: 'recover' }
    }
    if (ctx.streak >= 5) {
        return { message: `${ctx.streak}-day streak. Stay relentless.`, type: 'streak' }
    }
    if (ctx.recovery >= 90) {
        const action = ctx.goal === 'Strength' ? 'Push heavy today.' : 'Go all out today.'
        return { message: `Fully recovered. ${action}`, type: 'push' }
    }
    if (ctx.recovery >= 60) {
        return { message: 'Good recovery. Moderate intensity today.', type: 'push' }
    }
    if (ctx.recovery < 60 && ctx.hoursSinceLastWorkout !== null) {
        return { message: 'Still recovering. Light session recommended.', type: 'recover' }
    }
    return { message: 'Ready when you are. Let\'s build.', type: 'start' }
}
