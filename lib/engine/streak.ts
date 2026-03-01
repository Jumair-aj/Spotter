import { differenceInCalendarDays, parseISO } from 'date-fns';

export interface StreakData {
    current: number;
    longest: number;
    lastWorkoutDate: string | null; // ISO Date String (YYYY-MM-DD or equivalent)
}

/**
 * Pure function: calculates the new streak state after a workout is completed today.
 * Handles the logic of whether it increments, resets, or stays the same (if already trained today).
 */
export function calculateNewStreak(
    currentStreakData: StreakData,
    newWorkoutDateStr: string, // ISO Date String
): StreakData {
    const newDate = parseISO(newWorkoutDateStr);

    if (!currentStreakData.lastWorkoutDate) {
        // First workout ever
        return {
            current: 1,
            longest: 1,
            lastWorkoutDate: newWorkoutDateStr,
        };
    }

    const lastDate = parseISO(currentStreakData.lastWorkoutDate);
    const diffDays = Math.abs(differenceInCalendarDays(newDate, lastDate));

    if (diffDays === 0) {
        // Already worked out today. Streak does not increase, just maintains.
        return { ...currentStreakData };
    }

    if (diffDays === 1) {
        // Next consecutive day. Increment.
        const newCurrent = currentStreakData.current + 1;
        return {
            current: newCurrent,
            longest: Math.max(newCurrent, currentStreakData.longest),
            lastWorkoutDate: newWorkoutDateStr,
        };
    }

    // Missed a day (diffDays > 1). Streak resets to 1.
    return {
        current: 1,
        longest: currentStreakData.longest, // keep historic best
        lastWorkoutDate: newWorkoutDateStr,
    };
}
