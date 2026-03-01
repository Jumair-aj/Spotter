import { Activity, Navigation, Menu, Zap, Bell, Calendar, User } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { format } from 'date-fns'

export default async function DashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return null

    const { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    const today = new Date()

    return (
        <div className="p-6 text-white min-h-screen bg-black">
            <header className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-800 border border-gray-700 overflow-hidden">
                        <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || user.email || '')}&background=D4FF00&color=000&bold=true`}
                            alt="User avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 font-medium italic uppercase tracking-tighter">Welcome, {profile?.full_name?.split(' ')[0] || 'User'}</p>
                        <h1 className="text-xl font-black italic uppercase">{format(today, 'MMMM dd, yyyy')}</h1>
                    </div>
                </div>
                <button className="text-white">
                    <div className="relative">
                        <Menu className="w-6 h-6 text-[var(--color-brand-primary)]" />
                    </div>
                </button>
            </header>

            {/* Activity Graph Placeholder */}
            <div className="mb-8 relative h-12 w-full flex items-end justify-between px-2">
                <svg className="absolute inset-0 w-full h-full opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0,80 Q25,30 50,70 T100,50" fill="none" stroke="var(--color-brand-primary)" strokeWidth="1" />
                </svg>
                {[8, 9, 10, 11, 12, 13, 14, 15].map(day => (
                    <span key={day} className={`text-[10px] z-10 font-bold ${day === today.getDate() ? 'text-white' : 'text-gray-600'}`}>{day}</span>
                ))}
            </div>

            <section className="mb-8 relative">
                <h2 className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase mb-4 px-1">{format(today, 'MMMM')} goal</h2>
                <div className="bg-[var(--color-brand-primary)] text-black rounded-[2rem] p-6 flex items-center justify-between shadow-[0_20px_40px_rgba(212,255,0,0.15)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <Activity className="w-12 h-12" />
                    </div>
                    <div className="relative z-10">
                        <h3 className="font-black text-2xl mb-1 italic uppercase tracking-tighter">{profile?.goal || 'Build Muscle'}</h3>
                        <div className="flex gap-4 text-[10px] font-black uppercase italic opacity-70">
                            <p>{profile?.gym_routine || '3 times a week'}</p>
                            <p>{profile?.gym_time || 'Morning'}</p>
                        </div>
                    </div>
                    <div className="w-14 h-14 rounded-full border-[3px] border-black/10 flex items-center justify-center relative bg-black/5">
                        <div className="absolute inset-0 rounded-full border-[3px] border-black border-r-transparent border-t-transparent -rotate-45" />
                        <div className="w-2.5 h-2.5 rounded-full bg-black shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
                    </div>
                </div>
            </section>

            <section className="mb-8">
                <div className="flex justify-between items-end mb-4 px-1">
                    <h2 className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">Today activities</h2>
                    <button className="text-[10px] text-[var(--color-brand-primary)] font-bold uppercase tracking-widest">Manage</button>
                </div>

                <div className="glass-dark border-0 rounded-[2.5rem] p-7 space-y-8">
                    <div className="flex justify-between items-center">
                        <span className="font-black text-lg italic uppercase">Gym Session</span>
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-black italic text-gray-500 uppercase">{profile?.experience_level || 'Beginner'}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 pt-2">
                        <div className="space-y-1">
                            <p className="text-3xl font-black italic uppercase tracking-tighter">{profile?.session_duration || 60}</p>
                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.1em]">Minutes</p>
                        </div>
                        <div className="space-y-1 border-l border-white/5 pl-6">
                            <p className="text-3xl font-black italic uppercase tracking-tighter">{profile?.weekly_frequency || 3}</p>
                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.1em]">Days/Week</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nutrition Partial Card */}
            <section className="mb-4">
                <div className="flex justify-between items-end mb-4 px-1">
                    <h2 className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase">Stats</h2>
                    <span className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">{profile?.location || 'Your Gym'}</span>
                </div>
                <div className="glass-dark rounded-[2.5rem] p-6 h-32 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="w-32 h-32 border-8 border-gray-900 rounded-full absolute -bottom-16 flex items-start justify-center pt-4">
                        <div className="text-center">
                            <p className="text-xl font-black italic uppercase tracking-tighter">Level</p>
                            <p className="text-[8px] text-[var(--color-brand-primary)] font-black uppercase italic">{profile?.experience_level || 'New'}</p>
                        </div>
                    </div>
                    {/* Progress arc mockup */}
                    <div className="w-32 h-32 border-8 border-transparent border-t-[var(--color-brand-primary)] rounded-full absolute -bottom-16 rotate-[-45deg] lime-glow" />
                </div>
            </section>
        </div>
    )
}
