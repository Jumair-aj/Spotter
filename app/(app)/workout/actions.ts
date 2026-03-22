'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { generateWorkout } from '@/lib/engine/generate-workout'
import type { ExerciseDefinition } from '@/lib/engine/progression'

export async function startGeneratedSession() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    // Fetch user profile
    const { data: profile } = await supabase
        .from('user_profiles')
        .select('goal, experience_level, session_duration, weekly_frequency, equipment_access, limitations')
        .eq('id', user.id)
        .single()

    // Fetch available exercises
    const { data: exercises } = await supabase
        .from('exercises')
        .select('id, name, muscle_group, equipment, difficulty')

    if (!exercises || exercises.length === 0) {
        redirect('/workout?message=No+exercises+available')
    }

    // Fetch last completed workout's muscle groups for split rotation
    const { data: lastWorkout } = await supabase
        .from('workouts')
        .select('workout_exercises ( exercises ( muscle_group ) )')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .order('date', { ascending: false })
        .limit(1)
        .maybeSingle()

    const lastMuscleGroups = (lastWorkout?.workout_exercises ?? [])
        .map((we: any) => we.exercises?.muscle_group)
        .filter(Boolean) as string[]

    // Generate smart workout
    const template = generateWorkout({
        availableExercises: exercises as ExerciseDefinition[],
        experience: (profile?.experience_level ?? 'Beginner') as any,
        goal: (profile?.goal ?? 'Build Muscle') as any,
        targetDurationMinutes: profile?.session_duration ?? 60,
        weeklyFrequency: profile?.weekly_frequency ?? 3,
        equipment: profile?.equipment_access ?? 'Full Gym',
        limitations: (profile?.limitations as string[]) ?? [],
        lastMuscleGroups,
    })

    // Create workout as draft (prepare screen will show it)
    const { data: workout, error: workoutError } = await supabase
        .from('workouts')
        .insert({
            user_id: user.id,
            status: 'draft',
        })
        .select('id')
        .single()

    if (workoutError || !workout) {
        redirect('/workout?message=Failed+to+create+session')
    }

    if (template.exercises.length === 0) {
        await supabase.from('workouts').delete().eq('id', workout.id)
        redirect(
            '/workout?message=' +
                encodeURIComponent(
                    'No exercises could be selected. Check exercise muscle groups and difficulty in the database.'
                )
        )
    }

    const exerciseRows = template.exercises.map((e, index) => ({
        workout_id: workout.id,
        exercise_id: e.exercise.id,
        target_sets: e.targetSets,
        target_reps: e.targetReps,
        order_index: index,
    }))

    const { error: weError } = await supabase.from('workout_exercises').insert(exerciseRows)
    if (weError) {
        await supabase.from('workouts').delete().eq('id', workout.id)
        redirect(`/workout?message=${encodeURIComponent(weError.message)}`)
    }

    redirect(`/workout/prepare/${workout.id}`)
}

export async function createCustomWorkout(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const exerciseIds = formData.getAll('exerciseId') as string[]
    const targetSets = formData.getAll('targetSets') as string[]
    const targetReps = formData.getAll('targetReps') as string[]

    if (exerciseIds.length === 0) {
        redirect('/workout/custom?message=Select+at+least+one+exercise')
    }

    // Create workout
    const { data: workout, error } = await supabase
        .from('workouts')
        .insert({
            user_id: user.id,
            status: 'active',
        })
        .select('id')
        .single()

    if (error || !workout) {
        redirect('/workout/custom?message=Failed+to+create+workout')
    }

    const rows = exerciseIds.map((eid, i) => ({
        workout_id: workout.id,
        exercise_id: eid,
        target_sets: parseInt(targetSets[i]) || 3,
        target_reps: parseInt(targetReps[i]) || 10,
        order_index: i,
    }))

    const { error: weError } = await supabase.from('workout_exercises').insert(rows)
    if (weError) {
        await supabase.from('workouts').delete().eq('id', workout.id)
        redirect(`/workout/custom?message=${encodeURIComponent(weError.message)}`)
    }

    redirect(`/workout/session/${workout.id}`)
}
