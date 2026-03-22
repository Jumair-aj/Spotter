export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type ExerciseDifficulty = ExperienceLevel | 'Legend';
export type Goal = 'Build Muscle' | 'Lose Weight' | 'Strength';

export interface ExerciseDefinition {
    id: string;
    name: string;
    muscle_group: string;
    equipment: string | null;
    difficulty: ExerciseDifficulty;
}

export interface WorkoutTemplate {
    name: string;
    exercises: {
        exercise: ExerciseDefinition;
        targetSets: number;
        targetReps: number;
    }[];
}

/**
 * Pure function: calculates the next suggested weight/reps based on previous performance
 */
export function calculateProgression(
    previousWeight: number,
    previousTargetReps: number,
    previousActualReps: number[],
    experience: ExperienceLevel,
    goal: Goal
): { newWeight: number; newTargetReps: number } {
    // Simple Linear Progression model
    // If the user hit all target reps on all sets, increase weight.
    const hitAllReps = previousActualReps.every((reps) => reps >= previousTargetReps);

    if (hitAllReps) {
        // Standard increments
        const increment = experience === 'Beginner' ? 2.5 : 1.25;
        return {
            newWeight: previousWeight + increment,
            newTargetReps: previousTargetReps,
        };
    }

    // If failed, keep weight same, try to hit reps again
    return {
        newWeight: previousWeight,
        newTargetReps: previousTargetReps,
    };
}
