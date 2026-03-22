import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { canonicalMuscleGroup, EXERCISE_LIBRARY_GROUPS } from '@/lib/exercise-muscle-groups'
import { CustomWorkoutBuilder } from './CustomWorkoutBuilder'

type Row = {
    id: string
    name: string
    muscle_group: string
    equipment: string | null
    difficulty: string
}

export default async function CustomWorkoutPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const { data: exercises } = await supabase
        .from('exercises')
        .select('id, name, muscle_group, equipment, difficulty')
        .order('name')

    const list = (exercises ?? []) as Row[]

    // Bucket by canonical muscle (fixes mixed casing / odd labels from imports)
    const byCanon: Record<string, Row[]> = {}
    for (const ex of list) {
        const key = canonicalMuscleGroup(ex.muscle_group)
        if (!byCanon[key]) byCanon[key] = []
        byCanon[key].push(ex)
    }

    for (const k of Object.keys(byCanon)) {
        byCanon[k].sort((a, b) => a.name.localeCompare(b.name))
    }

    const allSorted = [...list].sort((a, b) => a.name.localeCompare(b.name))

    // Tab order: All → standard groups (only if non-empty) → Other
    const ordered: Record<string, Row[]> = {}
    if (allSorted.length > 0) ordered['All'] = allSorted
    for (const g of EXERCISE_LIBRARY_GROUPS) {
        if (byCanon[g]?.length) ordered[g] = byCanon[g]
    }
    if (byCanon['Other']?.length) ordered['Other'] = byCanon['Other']

    return <CustomWorkoutBuilder groups={ordered} />
}
