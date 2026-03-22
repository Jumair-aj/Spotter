import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SessionTracker } from './SessionTracker'
import type { ExperienceLevel, Goal } from '@/lib/engine/progression'

export default async function SessionPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const { data: workout } = await supabase
        .from('workouts')
        .select(`
            id,
            status,
            created_at,
            workout_exercises (
                id,
                target_sets,
                target_reps,
                suggested_weight,
                order_index,
                exercises (id, name, muscle_group, equipment),
                sets (id, reps, weight, completed)
            )
        `)
        .eq('id', id)
        .eq('user_id', user.id)
        .single()

    if (!workout) redirect('/workout')

    const { data: profile } = await supabase
        .from('user_profiles')
        .select('experience_level, goal')
        .eq('id', user.id)
        .single()

    // Mark as active when user enters session (from prepare/draft)
    if (workout.status === 'draft') {
        await supabase
            .from('workouts')
            .update({ status: 'active' })
            .eq('id', id)
    }

    // Sort exercises by order_index
    const exercises = (workout.workout_exercises ?? [])
        .sort((a: any, b: any) => a.order_index - b.order_index)
        .map((we: any) => ({
            id: we.id,
            name: we.exercises?.name ?? 'Unknown',
            muscleGroup: we.exercises?.muscle_group ?? '',
            equipment: we.exercises?.equipment ?? '',
            targetSets: we.target_sets,
            targetReps: we.target_reps,
            suggestedWeight: we.suggested_weight,
            completedSets: (we.sets ?? []).filter((s: any) => s.completed).map((s: any) => ({
                id: s.id,
                reps: s.reps,
                weight: s.weight,
            })),
        }))

    return (
        <SessionTracker
            workoutId={workout.id}
            status={workout.status}
            exercises={exercises}
            experience={(profile?.experience_level as ExperienceLevel) ?? 'Beginner'}
            goal={(profile?.goal as Goal) ?? 'Build Muscle'}
        />
    )
}
