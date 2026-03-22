/** Canonical labels used across the app (generator, custom builder, etc.) */
export const EXERCISE_LIBRARY_GROUPS = [
    'Chest',
    'Back',
    'Shoulders',
    'Triceps',
    'Biceps',
    'Quadriceps',
    'Hamstrings',
    'Glutes',
    'Calves',
    'Legs',
    'Core',
    'Abs',
] as const

/**
 * Maps DB `muscle_group` (any casing/spacing) to a canonical tab bucket.
 * Unknown values go to "Other" so they still show up somewhere.
 */
export function canonicalMuscleGroup(raw: string | null | undefined): string {
    const r = (raw ?? '').trim()
    if (!r) return 'Other'
    const lower = r.toLowerCase()
    for (const g of EXERCISE_LIBRARY_GROUPS) {
        if (g.toLowerCase() === lower) return g
    }
    return 'Other'
}
