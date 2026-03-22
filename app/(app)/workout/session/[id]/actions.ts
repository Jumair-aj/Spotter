'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function logSet(formData: FormData) {
    const supabase = await createClient()
    const workoutExerciseId = formData.get('workoutExerciseId') as string
    const reps = parseInt(formData.get('reps') as string)
    const weight = parseFloat(formData.get('weight') as string)
    const workoutId = formData.get('workoutId') as string

    const { error } = await supabase
        .from('sets')
        .insert({
            workout_exercise_id: workoutExerciseId,
            reps,
            weight,
            completed: true,
        })

    if (error) {
        console.error('Failed to log set:', error)
    }

    revalidatePath(`/workout/session/${workoutId}`)
}

export async function finishWorkout(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    const workoutId = formData.get('workoutId') as string

    if (!user) redirect('/login')

    // Calculate duration from created_at to now
    const { data: workout } = await supabase
        .from('workouts')
        .select('created_at')
        .eq('id', workoutId)
        .single()

    const duration = workout
        ? Math.round((Date.now() - new Date(workout.created_at).getTime()) / 1000)
        : null

    await supabase
        .from('workouts')
        .update({ status: 'completed', duration })
        .eq('id', workoutId)

    // Update streak
    const today = new Date().toISOString().split('T')[0]
    const { data: streak } = await supabase
        .from('streaks')
        .select('*')
        .eq('user_id', user.id)
        .single()

    if (streak) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
        const newCurrent = streak.last_workout === yesterday
            ? streak.current + 1
            : streak.last_workout === today
                ? streak.current
                : 1

        await supabase
            .from('streaks')
            .update({
                current: newCurrent,
                longest: Math.max(streak.longest, newCurrent),
                last_workout: today,
            })
            .eq('user_id', user.id)
    } else {
        await supabase
            .from('streaks')
            .insert({
                user_id: user.id,
                current: 1,
                longest: 1,
                last_workout: today,
            })
    }

    redirect(`/workout/summary/${workoutId}`)
}
