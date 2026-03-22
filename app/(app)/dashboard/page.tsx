import { Activity, Zap, Play, Brain, TrendingUp, ArrowUpRight, ArrowRight, Sparkles, MessageSquare } from 'lucide-react'
import { format, subDays } from 'date-fns'
import { getDashboardData } from '@/lib/data/dashboard'
import Link from 'next/link'
import { startGeneratedSession } from '../workout/actions'

export default async function DashboardPage() {
    const data = await getDashboardData()
    if (!data) return null

    const { profile, streak, volumeHistory, todayWorkout, aiInsight, recovery, momentum, workoutsThisWeek, targetPerWeek } = data
    const today = new Date()

    const momentumLabel = momentum === 'rising' ? 'Rising' : momentum === 'steady' ? 'Steady' : 'Declining'
    const momentumIcon = momentum === 'rising' ? '↑' : momentum === 'steady' ? '→' : '↓'
    const momentumColor = momentum === 'rising'
        ? 'text-[var(--color-brand-primary)]'
        : momentum === 'steady' ? 'text-yellow-400' : 'text-red-400'

    const momentumBg = momentum === 'rising'
        ? 'bg-[var(--color-brand-primary)]/10'
        : momentum === 'steady' ? 'bg-yellow-400/10' : 'bg-red-400/10'

    // Build workout summary for the "today" card
    const workoutMuscles = todayWorkout?.workout_exercises
        ?.map((we: any) => we.exercises?.muscle_group)
        .filter(Boolean)
        .filter((v: string, i: number, a: string[]) => a.indexOf(v) === i)
        .join(' + ') || null

    const exerciseCount = todayWorkout?.workout_exercises?.length ?? 0

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            {/* ── HEADER ── */}
            <header className="flex justify-between items-start mb-6 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 shrink-0 rounded-2xl bg-gray-800 border border-gray-700 overflow-hidden">
                        <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=D4FF00&color=000&bold=true`}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="min-w-0">
                        <p className="text-xs text-gray-500 font-medium italic uppercase tracking-tighter">Welcome, {profile?.full_name?.split(' ')[0] || 'User'}</p>
                        <h1 className="text-xl font-black italic uppercase">{format(today, 'MMMM dd, yyyy')}</h1>
                    </div>
                </div>
            </header>

            {/* ── AI INSIGHT LINE ── */}
            <div className="flex items-center gap-2.5 mb-8 px-1">
                <div className="w-7 h-7 rounded-lg bg-[var(--color-brand-primary)]/10 flex items-center justify-center shrink-0">
                    <Brain className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                </div>
                <p className="text-sm font-bold italic text-gray-300">
                    {aiInsight.message}
                </p>
            </div>

            {/* ── TODAY'S WORKOUT CARD (Hero) ── */}
            <section className="mb-6">
                <div className="glass-dark rounded-[2.5rem] p-7 border-white/5 relative overflow-hidden group">
                    {/* Background Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-primary)]/5 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-[var(--color-brand-primary)]/10 transition-colors" />

                    <div className="absolute top-0 right-0 p-6 opacity-[0.05]">
                        <Activity className="w-20 h-20 text-white" />
                    </div>

                    {todayWorkout ? (
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-2">
                                <div className={`w-2 h-2 rounded-full ${todayWorkout.status === 'completed' ? 'bg-[var(--color-brand-success)]' : 'bg-[var(--color-brand-primary)] animate-pulse'}`} />
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">
                                    {todayWorkout.status === 'completed' ? 'Session Complete' : 'Active Session'}
                                </p>
                            </div>
                            <h2 className="text-2xl font-black italic uppercase mb-1 tracking-tight">
                                {workoutMuscles || "Today's Session"}
                            </h2>
                            <p className="text-xs text-white/30 font-bold uppercase mb-6 flex items-center gap-2">
                                <span className="text-[var(--color-brand-primary)]/80">{exerciseCount} exercises</span>
                                <span className="w-1 h-1 rounded-full bg-white/20" />
                                <span>{profile?.session_duration ?? 60} min</span>
                            </p>
                            <div className="space-y-2 mb-8">
                                {todayWorkout.workout_exercises?.slice(0, 3).map((we: any) => (
                                    <div key={we.id} className="flex items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)]/50" />
                                        <p className="text-sm font-bold text-white/60 italic">
                                            {we.exercises?.name} <span className="text-white/20 ml-1">({we.target_sets}×{we.target_reps})</span>
                                        </p>
                                    </div>
                                ))}
                            </div>
                            {todayWorkout.status !== 'completed' && (
                                <Link
                                    href={`/workout/session/${todayWorkout.id}`}
                                    className="inline-flex h-14 px-8 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic items-center gap-3 lime-glow active:scale-95 transition-all text-sm group/btn"
                                >
                                    <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                                    Continue Training
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[var(--color-brand-primary)] animate-pulse" />
                                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Next Up</p>
                            </div>
                            <h2 className="text-2xl font-black italic uppercase mb-1 tracking-tight">Today's Session</h2>
                            <p className="text-xs text-white/30 font-bold uppercase mb-6">
                                Auto-generated • Based on your progress
                            </p>
                            <form action={startGeneratedSession}>
                                <button
                                    type="submit"
                                    className="inline-flex h-14 px-8 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic items-center gap-3 lime-glow active:scale-95 transition-all text-sm group/btn"
                                >
                                    <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                                    Start Training
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </section>

            {/* ── QUICK AI CHIPS ── */}
            <section className="mb-8">
                <div className="flex gap-2 overflow-x-auto scrollbar-hidden">
                    <Link href="/ai" className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/5 active:scale-95 transition-all">
                        <MessageSquare className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                        <span className="text-[10px] font-black uppercase italic text-gray-400">Ask Coach</span>
                    </Link>
                    <Link href="/workout/custom" className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/5 active:scale-95 transition-all">
                        <Sparkles className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                        <span className="text-[10px] font-black uppercase italic text-gray-400">Custom Workout</span>
                    </Link>
                    <Link href="/ai" className="shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/5 active:scale-95 transition-all">
                        <Zap className="w-3.5 h-3.5 text-[var(--color-brand-primary)]" />
                        <span className="text-[10px] font-black uppercase italic text-gray-400">Shorten Workout</span>
                    </Link>
                </div>
            </section>

            {/* ── GOAL CARD (Compact) ── */}
            <section className="mb-6">
                <h2 className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase mb-3 px-1">{format(today, 'MMMM')} goal</h2>
                <div className="bg-[var(--color-brand-primary)] text-black rounded-[2rem] p-5 flex items-center justify-between shadow-[0_12px_30px_rgba(212,255,0,0.12)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-20">
                        <Activity className="w-10 h-10" />
                    </div>
                    <div className="relative z-10">
                        <h3 className="font-black text-lg mb-0.5 italic uppercase tracking-tighter">{profile?.goal || 'Build Muscle'}</h3>
                        <div className="flex gap-3 text-[10px] font-black uppercase italic opacity-60">
                            <p>{profile?.gym_routine || '3 times a week'}</p>
                            <p>{profile?.gym_time || 'Morning'}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-black italic">{workoutsThisWeek}/{targetPerWeek}</p>
                        <p className="text-[8px] font-black uppercase opacity-60">This Week</p>
                    </div>
                </div>
            </section>

            {/* ── ACTIVITY GRAPH ── */}
            <section className="mb-6">
                <div className="flex items-end justify-between mb-4 px-1">
                    <h2 className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">7-Day Volume</h2>
                    <span className="text-[10px] font-black italic text-[var(--color-brand-primary)] uppercase">
                        +12% vs LW
                    </span>
                </div>
                <div className="relative h-20 w-full glass-dark rounded-[1.5rem] p-4 flex items-end overflow-hidden border-white/5">
                    <div className="absolute inset-0 px-2 pt-4 pb-8">
                        {volumeHistory && volumeHistory.length > 0 ? (
                            <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--color-brand-primary)" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="var(--color-brand-primary)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                {/* Fill Path */}
                                <path
                                    d={`M 0,100 L ${volumeHistory.map((v: any, i: number) => `${(i / Math.max(volumeHistory.length - 1, 1)) * 100},${100 - (v.volume / Math.max(...volumeHistory.map((vh: any) => vh.volume), 1)) * 100}`).join(' L ')} L 100,100 Z`}
                                    fill="url(#chartGradient)"
                                />
                                {/* Stroke Path */}
                                <path
                                    d={`M ${volumeHistory.map((v: any, i: number) => `${(i / Math.max(volumeHistory.length - 1, 1)) * 100},${100 - (v.volume / Math.max(...volumeHistory.map((vh: any) => vh.volume), 1)) * 100}`).join(' L ')}`}
                                    fill="none"
                                    stroke="var(--color-brand-primary)"
                                    strokeWidth="3"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="drop-shadow-[0_0_8px_rgba(212,255,0,0.4)]"
                                />
                            </svg>
                        ) : (
                            <div className="w-full h-[1px] bg-white/5 self-center" />
                        )}
                    </div>
                    <div className="relative z-10 w-full flex justify-between px-1">
                        {[0, 1, 2, 3, 4, 5, 6].map(offset => {
                            const date = subDays(today, 6 - offset)
                            const isToday = offset === 6
                            return (
                                <span key={offset} className={`text-[9px] font-black italic uppercase ${isToday ? 'text-white' : 'text-white/20'}`}>
                                    {format(date, 'EE').charAt(0)}
                                </span>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* ── STREAK + INTELLIGENCE BADGES ── */}
            <section className="mb-4">
                <div className="grid grid-cols-3 gap-3">
                    {/* Streak */}
                    <div className="glass-dark rounded-[2.2rem] p-5 border-white/5 text-center flex flex-col items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[var(--color-brand-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <p className="text-2xl font-black italic text-white mb-0.5 tracking-tighter">{streak?.current || 0}</p>
                        <p className="text-[8px] font-black uppercase text-[var(--color-brand-primary)] italic tracking-widest opacity-80">Streak</p>
                    </div>
                    {/* Recovery */}
                    <div className="glass-dark rounded-[2.2rem] p-5 border-white/5 text-center flex flex-col items-center justify-center relative overflow-hidden group">
                        <div className="absolute inset-0 bg-cyan-400/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <p className="text-2xl font-black italic text-white mb-0.5 tracking-tighter">{recovery}%</p>
                        <p className="text-[8px] font-black uppercase text-cyan-400 italic tracking-widest opacity-80">Recovery</p>
                    </div>
                    {/* Momentum */}
                    <div className={`glass-dark rounded-[2.2rem] p-5 border-white/5 text-center flex flex-col items-center justify-center relative overflow-hidden group`}>
                        <div className={`absolute inset-0 ${momentumBg} opacity-0 group-hover:opacity-100 transition-opacity`} />
                        <p className={`text-xl font-black italic mb-0.5 tracking-tighter ${momentumColor}`}>{momentumIcon}</p>
                        <p className={`text-[8px] font-black uppercase italic tracking-widest opacity-80 ${momentumColor}`}>{momentumLabel}</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
