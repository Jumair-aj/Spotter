import { Activity, Play, Plus, History } from 'lucide-react'
import Link from 'next/link'
import { startGeneratedSession } from './actions'

export default function WorkoutPage() {
    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Training</p>
                    <h1 className="text-3xl font-black italic uppercase">Workout</h1>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                    <History className="w-6 h-6 text-gray-500" />
                </div>
            </header>

            <div className="space-y-6">
                <div className="glass-dark rounded-[2.5rem] p-8 border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Activity className="w-24 h-24" />
                    </div>
                    <div className="relative z-10">
                        <h2 className="text-2xl font-black italic uppercase mb-2">Push Day</h2>
                        <p className="text-gray-500 text-sm mb-6 font-medium">Chest, Shoulders & Triceps • 6 exercises</p>
                        <form action={startGeneratedSession}>
                            <button
                                type="submit"
                                className="h-12 px-8 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center gap-2 lime-glow active:scale-95 transition-all"
                            >
                                <Play className="w-4 h-4 fill-current" />
                                Start Session
                            </button>
                        </form>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    <Link
                        href="/workout/custom"
                        className="glass-dark p-6 rounded-[2rem] border-white/5 flex items-center justify-between group hover:bg-white/5 transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                                <Plus className="w-6 h-6 text-[var(--color-brand-primary)]" />
                            </div>
                            <span className="font-black italic uppercase tracking-tighter">Custom Workout</span>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
