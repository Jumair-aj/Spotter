import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Trophy, Clock, Dumbbell, Flame, TrendingUp, Home } from 'lucide-react'

export default async function SummaryPage({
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
            name,
            status,
            duration,
            created_at,
            workout_exercises (
                id,
                target_sets,
                target_reps,
                suggested_weight,
                exercises (id, name, muscle_group),
                sets (id, reps, weight, completed)
            )
        `)
        .eq('id', id)
        .eq('user_id', user.id)
        .single()

    if (!workout) redirect('/workout')

    // Calculate stats
    const exercises = (workout.workout_exercises ?? []) as any[]
    const allSets = exercises.flatMap((we) => (we.sets ?? []).filter((s: any) => s.completed))

    const totalVolume = allSets.reduce((sum: number, s: any) => sum + s.weight * s.reps, 0)
    const totalSets = allSets.length
    const totalReps = allSets.reduce((sum: number, s: any) => sum + s.reps, 0)

    // Duration formatting
    const durationMin = workout.duration ? Math.round(workout.duration / 60) : 0

    // Find PRs — exercises where logged weight > suggested weight
    const prs: { name: string; weight: number }[] = []
    for (const we of exercises) {
        const maxLogged = Math.max(0, ...(we.sets ?? []).filter((s: any) => s.completed).map((s: any) => s.weight))
        if (maxLogged > 0 && we.suggested_weight && maxLogged > we.suggested_weight) {
            prs.push({ name: we.exercises?.name ?? 'Unknown', weight: maxLogged })
        }
    }

    // Unique muscle groups hit
    const muscleGroups = [...new Set(exercises.map((we) => we.exercises?.muscle_group).filter(Boolean))]

    // AI feedback line
    const feedback = totalSets >= exercises.reduce((a: number, e: any) => a + e.target_sets, 0)
        ? 'All target sets completed — strong session!'
        : `${totalSets} of ${exercises.reduce((a: number, e: any) => a + e.target_sets, 0)} sets completed — keep pushing next time.`

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            {/* Header */}
            <div className="text-center mb-8 pt-4">
                <div className="w-16 h-16 rounded-3xl bg-[var(--color-brand-primary)]/20 flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-[var(--color-brand-primary)]" />
                </div>
                <h1 className="text-2xl font-black italic uppercase tracking-tight">Workout Complete</h1>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">
                    {workout.name ?? 'Session'}
                </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <StatCard icon={<Clock className="w-4 h-4" />} label="Duration" value={`${durationMin} min`} />
                <StatCard icon={<Dumbbell className="w-4 h-4" />} label="Volume" value={`${Math.round(totalVolume).toLocaleString()} kg`} />
                <StatCard icon={<Flame className="w-4 h-4" />} label="Sets" value={`${totalSets}`} />
                <StatCard icon={<TrendingUp className="w-4 h-4" />} label="Total Reps" value={`${totalReps}`} />
            </div>

            {/* Muscles hit */}
            {muscleGroups.length > 0 && (
                <div className="glass-dark rounded-[2rem] p-6 border-white/5 mb-4">
                    <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-3">Muscles Hit</p>
                    <div className="flex flex-wrap gap-2">
                        {muscleGroups.map((mg) => (
                            <span key={mg} className="px-3 py-1.5 rounded-xl bg-white/5 text-[10px] font-black uppercase italic text-gray-300 tracking-tight">
                                {mg}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* PRs */}
            {prs.length > 0 && (
                <div className="glass-dark rounded-[2rem] p-6 border-white/5 mb-4">
                    <p className="text-[10px] font-black uppercase text-[var(--color-brand-primary)] tracking-widest mb-3">
                        🏆 Personal Records
                    </p>
                    <div className="space-y-2">
                        {prs.map((pr) => (
                            <div key={pr.name} className="flex items-center justify-between">
                                <span className="text-xs font-bold text-gray-300">{pr.name}</span>
                                <span className="text-sm font-black italic text-[var(--color-brand-primary)]">{pr.weight}kg</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* AI feedback */}
            <div className="glass-dark rounded-[2rem] p-6 border-white/5 mb-8">
                <p className="text-[10px] font-black uppercase text-gray-500 tracking-widest mb-2">AI Feedback</p>
                <p className="text-sm text-gray-300 leading-relaxed">{feedback}</p>
            </div>

            {/* Back to dashboard */}
            <Link
                href="/dashboard"
                className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center justify-center gap-2 lime-glow active:scale-95 transition-all"
            >
                <Home className="w-5 h-5" />
                Back to Dashboard
            </Link>
        </div>
    )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
    return (
        <div className="glass-dark rounded-[1.5rem] p-5 border-white/5">
            <div className="flex items-center gap-2 mb-2 text-[var(--color-brand-primary)]">
                {icon}
                <span className="text-[10px] font-black uppercase tracking-widest text-gray-500">{label}</span>
            </div>
            <p className="text-xl font-black italic">{value}</p>
        </div>
    )
}
