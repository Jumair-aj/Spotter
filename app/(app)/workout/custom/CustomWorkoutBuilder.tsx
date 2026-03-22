'use client'

import { useState } from 'react'
import { ChevronLeft, Plus, X, Play, Dumbbell } from 'lucide-react'
import Link from 'next/link'
import { createCustomWorkout } from '../actions'

interface Exercise {
    id: string
    name: string
    muscle_group: string
    equipment: string | null
    difficulty: string
}

interface SelectedExercise extends Exercise {
    targetSets: number
    targetReps: number
}

export function CustomWorkoutBuilder({
    groups,
}: {
    groups: Record<string, Exercise[] | undefined>
}) {
    const [selected, setSelected] = useState<SelectedExercise[]>([])
    const [activeGroup, setActiveGroup] = useState(() => Object.keys(groups)[0] ?? 'All')

    const tabKeys = Object.keys(groups)
    const active = tabKeys.includes(activeGroup) ? activeGroup : tabKeys[0] ?? ''

    const addExercise = (ex: Exercise) => {
        if (selected.find(s => s.id === ex.id)) return
        setSelected([...selected, { ...ex, targetSets: 3, targetReps: 10 }])
    }

    const removeExercise = (id: string) => {
        setSelected(selected.filter(s => s.id !== id))
    }

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            <header className="flex items-center gap-4 mb-8">
                <Link
                    href="/workout"
                    className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </Link>
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Build Your Own</p>
                    <h1 className="text-xl font-black italic uppercase">Custom Workout</h1>
                </div>
            </header>

            {/* Selected exercises */}
            {selected.length > 0 && (
                <div className="mb-8 space-y-3">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">
                        Your Workout ({selected.length} exercises)
                    </p>
                    {selected.map((ex, i) => (
                        <div key={ex.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-gray-600 w-5">{i + 1}</span>
                                <div>
                                    <p className="text-xs font-black italic uppercase">{ex.name}</p>
                                    <p className="text-[10px] text-gray-600 font-bold uppercase">
                                        {ex.targetSets}×{ex.targetReps} • {ex.muscle_group}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => removeExercise(ex.id)}
                                className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center hover:bg-red-500/20 transition-colors"
                            >
                                <X className="w-4 h-4 text-gray-500" />
                            </button>
                        </div>
                    ))}

                    <form action={createCustomWorkout}>
                        {selected.map(ex => (
                            <div key={ex.id}>
                                <input type="hidden" name="exerciseId" value={ex.id} />
                                <input type="hidden" name="targetSets" value={ex.targetSets} />
                                <input type="hidden" name="targetReps" value={ex.targetReps} />
                            </div>
                        ))}
                        <button
                            type="submit"
                            className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center justify-center gap-2 lime-glow active:scale-95 transition-all mt-4"
                        >
                            <Play className="w-5 h-5 fill-current" />
                            Start Workout
                        </button>
                    </form>
                </div>
            )}

            {/* Exercise library */}
            <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Exercise Library</p>

                {Object.keys(groups).length === 0 && (
                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center">
                        <p className="text-sm font-bold text-gray-400 mb-2">No exercises in your library</p>
                        <p className="text-xs text-gray-600">
                            Seed the <code className="text-[var(--color-brand-primary)]">exercises</code> table (e.g. run
                            migrations or import <code className="text-[var(--color-brand-primary)]">data/exercises.json</code>
                            ) so workouts can be built.
                        </p>
                    </div>
                )}

                {/* Muscle group tabs */}
                <div className="flex gap-2 overflow-x-auto scrollbar-hidden mb-6 pb-1">
                    {Object.keys(groups).map(group => (
                        <button
                            key={group}
                            onClick={() => setActiveGroup(group)}
                            className={`shrink-0 px-4 py-2 rounded-2xl text-[10px] font-black uppercase italic tracking-tighter transition-all ${
                                group === active
                                    ? 'bg-[var(--color-brand-primary)] text-black'
                                    : 'bg-white/5 text-gray-500'
                            }`}
                        >
                            {group}
                        </button>
                    ))}
                </div>

                {/* Exercises in group */}
                <div className="space-y-2">
                    {(groups[active] ?? []).map(ex => {
                        const isSelected = selected.some(s => s.id === ex.id)
                        return (
                            <button
                                key={ex.id}
                                onClick={() => addExercise(ex)}
                                disabled={isSelected}
                                className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                                    isSelected
                                        ? 'bg-[var(--color-brand-primary)]/10 border-[var(--color-brand-primary)]/20 opacity-50'
                                        : 'bg-white/5 border-white/5 active:scale-[0.98]'
                                }`}
                            >
                                <div className="flex items-center gap-3 text-left">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                                        <Dumbbell className="w-5 h-5 text-[var(--color-brand-primary)]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black italic uppercase">{ex.name}</p>
                                        <p className="text-[10px] text-gray-600 font-bold uppercase">
                                            {ex.equipment ?? 'Bodyweight'} • {ex.difficulty}
                                        </p>
                                    </div>
                                </div>
                                {!isSelected && <Plus className="w-5 h-5 text-gray-600" />}
                            </button>
                        )
                    })}

                    {Object.keys(groups).length > 0 && (groups[active] ?? []).length === 0 && (
                        <p className="text-center text-gray-600 text-sm py-8 font-medium italic">
                            No exercises in this group — try the &quot;All&quot; tab
                        </p>
                    )}
                </div>
            </div>
        </div>
    )
}
