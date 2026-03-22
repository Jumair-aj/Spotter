import { TrendingUp, Award, Calendar, ChevronRight, Activity, Target } from 'lucide-react'
import { getProgressData } from '@/lib/data/progress'
import { format } from 'date-fns'
import Link from 'next/link'

export default async function ProgressPage() {
    const data = await getProgressData()

    if (!data) {
        return (
            <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)] flex items-center justify-center">
                <p className="text-gray-500 font-bold italic uppercase">Loading your progress...</p>
            </div>
        )
    }

    const {
        totalWorkouts,
        totalVolume,
        totalSets,
        muscleGroups,
        personalRecords,
        currentStreak,
        recentWorkouts
    } = data

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)] pb-32">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Growth & Data</p>
                    <h1 className="text-3xl font-black italic uppercase">Progress</h1>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-[var(--color-brand-primary)]" />
                </div>
            </header>

            <div className="space-y-6">
                {/* ── OVERVIEW STATS ── */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="glass-dark p-6 rounded-[2rem] border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Activity className="w-8 h-8" />
                        </div>
                        <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Total Volume</p>
                        <p className="text-2xl font-black italic uppercase">
                            {(totalVolume / 1000).toFixed(1)}k <span className="text-[10px] text-gray-600">kg</span>
                        </p>
                    </div>
                    <div className="glass-dark p-6 rounded-[2rem] border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-3 opacity-10">
                            <Target className="w-8 h-8" />
                        </div>
                        <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Workouts</p>
                        <p className="text-2xl font-black italic uppercase">
                            {totalWorkouts} <span className="text-[10px] text-gray-600">Sessions</span>
                        </p>
                    </div>
                </div>

                {/* ── PERSONAL RECORDS ── */}
                <div className="glass-dark rounded-[2.5rem] p-8 border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-sm font-black italic uppercase tracking-widest">Strength PRs</h2>
                        <Award className="w-5 h-5 text-[var(--color-brand-primary)]" />
                    </div>
                    <div className="space-y-4">
                        {personalRecords.length > 0 ? personalRecords.map((pr, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-[var(--color-brand-dark-bg)] flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 text-[var(--color-brand-primary)]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase italic">{pr.exercise_name}</p>
                                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">
                                            {format(new Date(pr.date), 'MMM dd')} • {pr.weight}kg × {pr.reps}
                                        </p>
                                    </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-gray-700" />
                            </div>
                        )) : (
                            <p className="text-center text-gray-600 text-[10px] font-bold uppercase py-4">Finish workouts to track PRs</p>
                        )}
                    </div>
                </div>

                {/* ── MUSCLE FOCUS ── */}
                <div className="glass-dark rounded-[2.5rem] p-8 border-white/5">
                    <h2 className="text-sm font-black italic uppercase tracking-widest mb-6">Muscle Distribution</h2>
                    <div className="space-y-5">
                        {muscleGroups.slice(0, 5).map((mg, i) => {
                            const maxVol = muscleGroups[0].volume
                            const percent = (mg.volume / maxVol) * 100
                            return (
                                <div key={i} className="space-y-1.5">
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-black uppercase italic text-gray-400">{mg.muscle_group}</span>
                                        <span className="text-[10px] font-black italic text-[var(--color-brand-primary)]">
                                            {Math.round(mg.volume / 1000)}k kg
                                        </span>
                                    </div>
                                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[var(--color-brand-primary)] rounded-full opacity-80"
                                            style={{ width: `${percent}%` }}
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* ── RECENT SESSIONS ── */}
                <div className="space-y-4">
                    <h2 className="text-[10px] font-black uppercase text-gray-500 tracking-widest px-1">Recent Sessions</h2>
                    <div className="space-y-3">
                        {recentWorkouts.map((w) => (
                            <Link
                                key={w.id}
                                href={`/workout/session/${w.id}`}
                                className="flex items-center justify-between p-5 rounded-[2rem] bg-white/5 border border-white/5 active:scale-[0.98] transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-black border border-white/5 flex flex-col items-center justify-center">
                                        <p className="text-[8px] font-black uppercase text-gray-600 leading-none mb-0.5">{format(new Date(w.date), 'MMM')}</p>
                                        <p className="text-lg font-black leading-none italic">{format(new Date(w.date), 'dd')}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase italic">{w.muscles.join(' + ') || 'Full Body'}</p>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase">{w.exerciseCount} exercises • {Math.round(w.volume / 1000)}k kg</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-800" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
