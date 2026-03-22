import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { Brain, Play, MessageSquare, Dumbbell, Clock, ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { differenceInHours } from 'date-fns'

export default async function PreparePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const { data: workout } = await supabase
        .from('workouts')
        .select(`
            id,
            status,
            workout_exercises (
                id,
                target_sets,
                target_reps,
                order_index,
                exercises (name, muscle_group, equipment)
            )
        `)
        .eq('id', id)
        .eq('user_id', user.id)
        .single()

    if (!workout) redirect('/workout')

    // If already active/completed, go straight to session
    if (workout.status === 'active') redirect(`/workout/session/${id}`)

    const exercises = (workout.workout_exercises ?? [])
        .sort((a: any, b: any) => a.order_index - b.order_index)

    const muscleGroups = [...new Set(exercises.map((e: any) => e.exercises?.muscle_group).filter(Boolean))]
    const totalSets = exercises.reduce((a: number, e: any) => a + e.target_sets, 0)
    const estMinutes = exercises.length * 10

    // Determine workout name from muscle groups
    const workoutName = muscleGroups.length <= 2
        ? muscleGroups.join(' + ')
        : muscleGroups.slice(0, 2).join(' + ') + ` +${muscleGroups.length - 2}`

    // AI insight
    const { data: streak } = await supabase
        .from('streaks')
        .select('last_workout, current')
        .eq('user_id', user.id)
        .single()

    const hoursSince = streak?.last_workout
        ? differenceInHours(new Date(), new Date(streak.last_workout))
        : null
    const recovery = hoursSince !== null
        ? Math.min(100, Math.round((hoursSince / 48) * 100))
        : 100

    let aiMessage = "Ready when you are. Let's build."
    if (recovery >= 90) aiMessage = "You're fully recovered. Increase intensity today."
    else if (recovery >= 60) aiMessage = "Good recovery. Moderate intensity recommended."
    else if (recovery < 60 && hoursSince !== null) aiMessage = "Still recovering. Focus on form over weight."

    // Mark workout as active when user views preview
    await supabase
        .from('workouts')
        .update({ status: 'draft' })
        .eq('id', id)
        .eq('status', 'draft')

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
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Session Preview</p>
                    <h1 className="text-xl font-black italic uppercase">{workoutName}</h1>
                </div>
            </header>

            {/* AI Insight */}
            <div className="flex items-center gap-2.5 mb-8 px-1">
                <div className="w-8 h-8 rounded-xl bg-[var(--color-brand-primary)]/10 flex items-center justify-center shrink-0">
                    <Brain className="w-4 h-4 text-[var(--color-brand-primary)]" />
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">AI Coach</p>
                    <p className="text-sm font-bold italic text-gray-300">{aiMessage}</p>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-8">
                <div className="glass-dark rounded-2xl p-4 border-white/5 text-center">
                    <p className="text-lg font-black italic">{exercises.length}</p>
                    <p className="text-[8px] font-black uppercase text-gray-500">Exercises</p>
                </div>
                <div className="glass-dark rounded-2xl p-4 border-white/5 text-center">
                    <p className="text-lg font-black italic">{totalSets}</p>
                    <p className="text-[8px] font-black uppercase text-gray-500">Total Sets</p>
                </div>
                <div className="glass-dark rounded-2xl p-4 border-white/5 text-center">
                    <p className="text-lg font-black italic">~{estMinutes}</p>
                    <p className="text-[8px] font-black uppercase text-gray-500">Minutes</p>
                </div>
            </div>

            {/* Exercise List */}
            <div className="space-y-3 mb-10">
                {exercises.map((we: any, i: number) => (
                    <div key={we.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                        <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                            <Dumbbell className="w-4 h-4 text-[var(--color-brand-primary)]" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-black italic uppercase truncate">{we.exercises?.name}</p>
                            <p className="text-[10px] text-gray-600 font-bold uppercase">
                                {we.exercises?.muscle_group} • {we.target_sets}×{we.target_reps}
                            </p>
                        </div>
                        <span className="text-[10px] font-black text-gray-700 italic">{i + 1}</span>
                    </div>
                ))}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
                <Link
                    href={`/workout/session/${id}`}
                    className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center justify-center gap-2 lime-glow active:scale-95 transition-all text-sm"
                >
                    <Play className="w-5 h-5 fill-current" />
                    Start Now
                </Link>
                <Link
                    href="/ai"
                    className="w-full h-14 rounded-2xl bg-white/5 border border-white/5 text-gray-400 font-black uppercase italic flex items-center justify-center gap-2 hover:bg-white/10 transition-all active:scale-95 text-sm"
                >
                    <MessageSquare className="w-5 h-5" />
                    Modify with AI
                </Link>
            </div>
        </div>
    )
}
