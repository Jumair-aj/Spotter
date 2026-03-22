import { type ExperienceLevel, type Goal, type ExerciseDefinition, type WorkoutTemplate } from './progression';

// Muscle group splits
const PUSH_MUSCLES = ['Chest', 'Shoulders', 'Triceps'];
const PULL_MUSCLES = ['Back', 'Biceps'];
const LEG_MUSCLES = ['Quadriceps', 'Hamstrings', 'Glutes', 'Calves', 'Legs'];
const UPPER_MUSCLES = [...PUSH_MUSCLES, ...PULL_MUSCLES];
const ALL_MUSCLES = [...UPPER_MUSCLES, ...LEG_MUSCLES, 'Core', 'Abs'];

// Equipment mapping
const EQUIPMENT_MAP: Record<string, string[]> = {
    'Full Gym': [], // no filter, allow everything
    'Dumbbells Only': ['Dumbbell', 'Bodyweight', 'None', ''],
    'Home Minimal': ['Bodyweight', 'None', ''],
};

// Injury → muscle groups to avoid
const LIMITATION_MAP: Record<string, string[]> = {
    'Knee': ['Quadriceps', 'Legs', 'Calves', 'Glutes'],
    'Shoulder': ['Shoulders', 'Chest'],
    'Back': ['Back'],
    'Wrist': ['Biceps', 'Triceps'],
};

function normMuscle(m: string): string {
    return m.trim().toLowerCase()
}

/** Matches DB values that differ only by casing/spacing from our split lists */
function muscleInTargets(muscle: string, targets: string[]): boolean {
    const m = normMuscle(muscle)
    return targets.some(t => normMuscle(t) === m)
}

function isExcludedMuscle(muscle: string, excluded: Set<string>): boolean {
    const m = normMuscle(muscle)
    for (const x of excluded) {
        if (normMuscle(x) === m) return true
    }
    return false
}

function muscleInList(muscle: string, list: string[]): boolean {
    return list.some(x => normMuscle(x) === normMuscle(muscle))
}

interface GenerateOptions {
    availableExercises: ExerciseDefinition[];
    experience: ExperienceLevel;
    goal: Goal;
    targetDurationMinutes: number;
    weeklyFrequency: number;
    equipment: string;
    limitations: string[];
    lastMuscleGroups: string[]; // muscle groups from previous workout
}

/**
 * Determines today's target muscle groups based on training split
 * and what was trained last.
 */
function decideSplit(
    weeklyFrequency: number,
    lastMuscleGroups: string[]
): { name: string; targetMuscles: string[] } {
    // 2–3 days: Full Body
    if (weeklyFrequency <= 3) {
        return { name: 'Full Body', targetMuscles: ALL_MUSCLES };
    }

    // 4 days: Upper / Lower
    if (weeklyFrequency === 4) {
        const lastWasUpper = lastMuscleGroups.some(m => muscleInList(m, UPPER_MUSCLES));
        const lastWasLeg = lastMuscleGroups.some(m => muscleInList(m, LEG_MUSCLES));
        if (lastWasUpper && !lastWasLeg) {
            return { name: 'Lower Body', targetMuscles: [...LEG_MUSCLES, 'Core', 'Abs'] };
        }
        return { name: 'Upper Body', targetMuscles: UPPER_MUSCLES };
    }

    // 5–6 days: Push / Pull / Legs
    const lastWasPush = lastMuscleGroups.some(m => muscleInList(m, PUSH_MUSCLES));
    const lastWasPull = lastMuscleGroups.some(m => muscleInList(m, PULL_MUSCLES));
    const lastWasLeg = lastMuscleGroups.some(m => muscleInList(m, LEG_MUSCLES));

    if (lastWasPush && !lastWasPull) return { name: 'Pull Day', targetMuscles: [...PULL_MUSCLES, 'Core'] };
    if (lastWasPull && !lastWasLeg) return { name: 'Leg Day', targetMuscles: LEG_MUSCLES };
    return { name: 'Push Day', targetMuscles: PUSH_MUSCLES };
}

/**
 * Smart workout generator: split-aware, equipment-filtered, injury-safe.
 */
export function generateWorkout(options: GenerateOptions): WorkoutTemplate;
export function generateWorkout(
    availableExercises: ExerciseDefinition[],
    experience: ExperienceLevel,
    goal: Goal,
    targetDurationMinutes: number
): WorkoutTemplate;
export function generateWorkout(
    arg1: GenerateOptions | ExerciseDefinition[],
    arg2?: ExperienceLevel,
    arg3?: Goal,
    arg4?: number
): WorkoutTemplate {
    // Support both old and new call signatures
    const opts: GenerateOptions = Array.isArray(arg1)
        ? {
            availableExercises: arg1,
            experience: arg2!,
            goal: arg3!,
            targetDurationMinutes: arg4!,
            weeklyFrequency: 3,
            equipment: 'Full Gym',
            limitations: [],
            lastMuscleGroups: [],
        }
        : arg1;

    const {
        availableExercises, experience, goal, targetDurationMinutes,
        weeklyFrequency, equipment, limitations, lastMuscleGroups,
    } = opts;

    // 1. Decide today's split
    const split = decideSplit(weeklyFrequency, lastMuscleGroups);

    // 2. Build excluded muscle set from injuries
    const excludedMuscles = new Set<string>();
    for (const lim of limitations) {
        for (const m of LIMITATION_MAP[lim] ?? []) excludedMuscles.add(m);
    }

    // 3. Equipment filter
    const allowedEquipment = EQUIPMENT_MAP[equipment];
    const hasEquipmentFilter = allowedEquipment && allowedEquipment.length > 0;

    const passesExperience = (ex: ExerciseDefinition) => {
        const tier = ex.difficulty as string;
        if (experience === 'Beginner' && tier !== 'Beginner') return false;
        if (experience === 'Intermediate' && tier === 'Legend') return false;
        return true;
    };

    // 4. Filter exercises (case-insensitive muscle_group so imported rows still match)
    let pool = availableExercises.filter(ex => {
        if (!passesExperience(ex)) return false;
        if (!muscleInTargets(ex.muscle_group, split.targetMuscles)) return false;
        if (isExcludedMuscle(ex.muscle_group, excludedMuscles)) return false;
        if (hasEquipmentFilter && !allowedEquipment.includes(ex.equipment ?? '')) return false;
        return true;
    });

    // Fallback: if pool too small, relax muscle group filter
    if (pool.length < 3) {
        pool = availableExercises.filter(ex => {
            if (!passesExperience(ex)) return false;
            if (isExcludedMuscle(ex.muscle_group, excludedMuscles)) return false;
            if (hasEquipmentFilter && !allowedEquipment.includes(ex.equipment ?? '')) return false;
            return true;
        });
    }

    // Last resort: any exercise the user can still do (avoids empty workout_exercises inserts)
    if (pool.length === 0) {
        pool = availableExercises.filter(ex => {
            if (!passesExperience(ex)) return false;
            if (hasEquipmentFilter && !allowedEquipment.includes(ex.equipment ?? '')) return false;
            return true;
        });
    }
    if (pool.length === 0) {
        pool = [...availableExercises];
    }

    if (pool.length === 0) {
        return { name: split.name, exercises: [] };
    }

    // 5. Rep/set scheme based on goal
    const targetSets = goal === 'Strength' ? 5 : (goal === 'Build Muscle' ? 4 : 3);
    const targetReps = goal === 'Strength' ? 5 : (goal === 'Build Muscle' ? 10 : 15);

    // 6. Pick exercises (1 exercise ≈ 10 min)
    const numExercises = Math.max(3, Math.floor(targetDurationMinutes / 10));

    // Spread across muscle groups for variety
    const byMuscle = new Map<string, ExerciseDefinition[]>();
    for (const ex of pool) {
        const arr = byMuscle.get(ex.muscle_group) ?? [];
        arr.push(ex);
        byMuscle.set(ex.muscle_group, arr);
    }

    // Round-robin pick from each muscle group
    const selected: ExerciseDefinition[] = [];
    const muscleKeys = [...byMuscle.keys()];
    let idx = 0;
    while (selected.length < numExercises && selected.length < pool.length) {
        const key = muscleKeys[idx % muscleKeys.length];
        const group = byMuscle.get(key)!;
        // Pick a random one from this group that isn't already selected
        const remaining = group.filter(e => !selected.includes(e));
        if (remaining.length > 0) {
            const pick = remaining[Math.floor(Math.random() * remaining.length)];
            selected.push(pick);
        }
        idx++;
        // Safety: if we've cycled through all groups without adding, break
        if (idx > numExercises * muscleKeys.length) break;
    }

    return {
        name: split.name,
        exercises: selected.map(exercise => ({ exercise, targetSets, targetReps })),
    };
}
