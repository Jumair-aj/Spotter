import { TrendingUp, Award, Calendar, ChevronRight } from 'lucide-react'

export default function ProgressPage() {
    return (
        <div className="p-6 text-white min-h-screen bg-black">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Growth</p>
                    <h1 className="text-3xl font-black italic uppercase">Progress</h1>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[var(--color-brand-primary)]" />
                </div>
            </header>

            <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="glass-dark p-6 rounded-[2rem] border-white/5">
                        <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Total Volume</p>
                        <p className="text-2xl font-black italic uppercase">12.4k <span className="text-[10px] text-gray-600">kg</span></p>
                    </div>
                    <div className="glass-dark p-6 rounded-[2rem] border-white/5">
                        <p className="text-[10px] font-black uppercase text-gray-500 mb-2">Workouts</p>
                        <p className="text-2xl font-black italic uppercase">24 <span className="text-[10px] text-gray-600">Total</span></p>
                    </div>
                </div>

                <div className="glass-dark rounded-[2.5rem] p-8 border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-sm font-black italic uppercase tracking-widest">Achievements</h2>
                        <Award className="w-5 h-5 text-[var(--color-brand-primary)]" />
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 text-[var(--color-brand-primary)]" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black uppercase italic">New PR: Bench Press</p>
                                        <p className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">March 12 • 85kg</p>
                                    </div>
                                </div>
                                <ChevronRight className="w-4 h-4 text-gray-700" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
