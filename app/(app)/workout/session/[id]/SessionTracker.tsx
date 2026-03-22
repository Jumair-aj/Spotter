'use client'

import { useState } from 'react'
import { Check, ChevronLeft, Dumbbell, Flag, Minus, Plus, TrendingUp } from 'lucide-react'
import Link from 'next/link'
import { logSet, finishWorkout } from './actions'
import { calculateProgression, type ExperienceLevel, type Goal } from '@/lib/engine/progression'

interface Exercise {
    id: string
    name: string
    muscleGroup: string
    equipment: string
    targetSets: number
    targetReps: number
    suggestedWeight: number | null
    completedSets: { id: string; reps: number; weight: number }[]
}

export function SessionTracker({
    workoutId,
    status,
    exercises,
    experience,
    goal,
}: {
    workoutId: string
    status: string
    exercises: Exercise[]
    experience: ExperienceLevel
    goal: Goal
}) {
    const [activeIndex, setActiveIndex] = useState(0)
    const current = exercises[activeIndex]
    const isCompleted = status === 'completed'

    const totalSetsTarget = exercises.reduce((a, e) => a + e.targetSets, 0)
    const totalSetsDone = exercises.reduce((a, e) => a + e.completedSets.length, 0)
    const progress = totalSetsTarget > 0 ? (totalSetsDone / totalSetsTarget) * 100 : 0

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            {/* Header */}
            <header className="flex items-center justify-between mb-6">
                <Link
                    href="/workout"
                    className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </Link>
                <div className="text-center">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Active Session</p>
                    <p className="text-xs font-black italic uppercase text-[var(--color-brand-primary)]">
                        {totalSetsDone}/{totalSetsTarget} sets
                    </p>
                </div>
                <form action={finishWorkout}>
                    <input type="hidden" name="workoutId" value={workoutId} />
                    <button
                        type="submit"
                        disabled={isCompleted}
                        className="w-10 h-10 rounded-2xl bg-[var(--color-brand-primary)] flex items-center justify-center disabled:opacity-30 active:scale-90 transition-all"
                    >
                        <Flag className="w-5 h-5 text-black" />
                    </button>
                </form>
            </header>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-white/5 rounded-full mb-8 overflow-hidden">
                <div
                    className="h-full bg-[var(--color-brand-primary)] rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />
            </div>

            {/* Exercise tabs */}
            <div className="flex gap-2 overflow-x-auto scrollbar-hidden mb-8 pb-1">
                {exercises.map((ex, i) => {
                    const done = ex.completedSets.length >= ex.targetSets
                    return (
                        <button
                            key={ex.id}
                            onClick={() => setActiveIndex(i)}
                            className={`shrink-0 px-4 py-2 rounded-2xl text-[10px] font-black uppercase italic tracking-tighter transition-all ${
                                i === activeIndex
                                    ? 'bg-[var(--color-brand-primary)] text-black'
                                    : done
                                        ? 'bg-white/10 text-[var(--color-brand-primary)]'
                                        : 'bg-white/5 text-gray-500'
                            }`}
                        >
                            {ex.name.length > 12 ? ex.name.slice(0, 12) + '…' : ex.name}
                        </button>
                    )
                })}
            </div>

            {/* Current exercise */}
            {current && (
                <div className="space-y-6">
                    <div className="glass-dark rounded-[2.5rem] p-8 border-white/5">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                <Dumbbell className="w-5 h-5 text-[var(--color-brand-primary)]" />
                            </div>
                            <div>
                                <h2 className="text-lg font-black italic uppercase">{current.name}</h2>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                                    {current.muscleGroup} {current.equipment ? `• ${current.equipment}` : ''}
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-600 font-bold uppercase mt-4">
                            Target: {current.targetSets} sets × {current.targetReps} reps
                            {current.suggestedWeight ? ` @ ${current.suggestedWeight}kg` : ''}
                        </p>
                    </div>

                    {/* Completed sets */}
                    {current.completedSets.length > 0 && (
                        <div className="space-y-2">
                            {current.completedSets.map((s, i) => (
                                <div key={s.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-xl bg-[var(--color-brand-primary)]/20 flex items-center justify-center">
                                            <Check className="w-4 h-4 text-[var(--color-brand-primary)]" />
                                        </div>
                                        <span className="text-xs font-black uppercase italic text-gray-400">Set {i + 1}</span>
                                    </div>
                                    <span className="text-sm font-black italic">
                                        {s.weight}kg × {s.reps}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Log set form */}
                    {current.completedSets.length < current.targetSets && !isCompleted && (
                        <SetLogger
                            workoutId={workoutId}
                            workoutExerciseId={current.id}
                            defaultWeight={current.suggestedWeight ?? (current.completedSets.length > 0 ? current.completedSets[current.completedSets.length - 1].weight : 20)}
                            targetReps={current.targetReps}
                            setNumber={current.completedSets.length + 1}
                            previousSets={current.completedSets}
                            experience={experience}
                            goal={goal}
                        />
                    )}

                    {current.completedSets.length >= current.targetSets && (
                        <div className="text-center py-6">
                            <p className="text-[var(--color-brand-primary)] font-black italic uppercase text-sm">All sets done!</p>
                            {activeIndex < exercises.length - 1 && (
                                <button
                                    onClick={() => setActiveIndex(activeIndex + 1)}
                                    className="mt-3 text-xs text-gray-500 font-bold uppercase tracking-widest hover:text-white transition-colors"
                                >
                                    Next exercise →
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

function SetLogger({
    workoutId,
    workoutExerciseId,
    defaultWeight,
    targetReps,
    setNumber,
    previousSets,
    experience,
    goal,
}: {
    workoutId: string
    workoutExerciseId: string
    defaultWeight: number
    targetReps: number
    setNumber: number
    previousSets: { reps: number; weight: number }[]
    experience: ExperienceLevel
    goal: Goal
}) {
    const [weight, setWeight] = useState(defaultWeight)
    const [reps, setReps] = useState(targetReps)

    const lastSet = previousSets[previousSets.length - 1]
    const suggestion = lastSet
        ? calculateProgression(lastSet.weight, targetReps, [lastSet.reps], experience, goal)
        : null

    const deltaKg = lastSet && suggestion ? Math.round((suggestion.newWeight - lastSet.weight) * 100) / 100 : 0
    const showSuggestion = Boolean(lastSet && deltaKg > 0 && lastSet.reps >= targetReps)

    return (
        <form action={logSet} className="glass-dark rounded-[2rem] p-6 border-white/5 space-y-5">
            <input type="hidden" name="workoutId" value={workoutId} />
            <input type="hidden" name="workoutExerciseId" value={workoutExerciseId} />
            <input type="hidden" name="weight" value={weight} />
            <input type="hidden" name="reps" value={reps} />

            <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest">
                Set {setNumber}
            </p>

            {showSuggestion && (
                <button
                    type="button"
                    onClick={() => setWeight(suggestion!.newWeight)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)] active:scale-95 transition-all"
                >
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">
                        Try +{deltaKg}kg next set
                    </span>
                </button>
            )}

            <div className="grid grid-cols-2 gap-4">
                {/* Weight */}
                <div>
                    <p className="text-[10px] text-gray-600 font-bold uppercase mb-2">Weight (kg)</p>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setWeight(Math.max(0, weight - 2.5))}
                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center active:scale-90 transition-all"
                        >
                            <Minus className="w-4 h-4 text-gray-400" />
                        </button>
                        <span className="flex-1 text-center text-xl font-black italic">{weight}</span>
                        <button
                            type="button"
                            onClick={() => setWeight(weight + 2.5)}
                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center active:scale-90 transition-all"
                        >
                            <Plus className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Reps */}
                <div>
                    <p className="text-[10px] text-gray-600 font-bold uppercase mb-2">Reps</p>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setReps(Math.max(1, reps - 1))}
                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center active:scale-90 transition-all"
                        >
                            <Minus className="w-4 h-4 text-gray-400" />
                        </button>
                        <span className="flex-1 text-center text-xl font-black italic">{reps}</span>
                        <button
                            type="button"
                            onClick={() => setReps(reps + 1)}
                            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center active:scale-90 transition-all"
                        >
                            <Plus className="w-4 h-4 text-gray-400" />
                        </button>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center justify-center gap-2 lime-glow active:scale-95 transition-all"
            >
                <Check className="w-5 h-5" />
                Log Set
            </button>
        </form>
    )
}
