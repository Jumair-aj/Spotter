import { type ExperienceLevel, type Goal, type ExerciseDefinition, type WorkoutTemplate } from './progression';

/**
 * Pure function: Generates a workout template completely offline/locally without AI
 * based on user constraints.
 */
export function generateWorkout(
    availableExercises: ExerciseDefinition[],
    experience: ExperienceLevel,
    goal: Goal,
    targetDurationMinutes: number
): WorkoutTemplate {
    // Simple heuristic: 1 exercise = ~10 mins (including rest)
    const numExercises = Math.max(3, Math.floor(targetDurationMinutes / 10));

    // If building muscle, more volume (3-4 sets of 8-12)
    // If strength, lower rep higher set (5 sets of 5)
    // If losing weight, high rep (3 sets of 15)
    const targetSets = goal === 'Strength' ? 5 : (goal === 'Build Muscle' ? 4 : 3);
    const targetReps = goal === 'Strength' ? 5 : (goal === 'Build Muscle' ? 10 : 15);

    // Filter exercises appropriate for experience
    const appropriateExercises = availableExercises.filter(ex => {
        if (experience === 'Beginner') return ex.difficulty === 'Beginner';
        return true; // Advanced can do anything
    });

    // Pick random exercises for this demonstration (In a real scenario, this would follow a split PPL/Bro split, etc.)
    const selected = [];
    const shuffled = [...appropriateExercises].sort(() => 0.5 - Math.random());

    for (let i = 0; i < Math.min(numExercises, shuffled.length); i++) {
        selected.push({
            exercise: shuffled[i],
            targetSets,
            targetReps
        });
    }

    return {
        name: `${goal} Day - ${new Date().toLocaleDateString()}`,
        exercises: selected
    };
}
