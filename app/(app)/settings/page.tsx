import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ChevronLeft, User, MapPin, Calendar, Clock, Trophy, Target } from 'lucide-react'
import Link from 'next/link'
import { SignOutButton } from '@/components/SignOutButton'
import { updateProfile } from './actions'

export default async function SettingsPage({
    searchParams,
}: {
    searchParams: Promise<{ message?: string }>
}) {
    const params = await searchParams
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single()

    return (
        <div className="p-6 text-white min-h-screen bg-[var(--color-brand-dark-bg)]">
            <header className="flex items-center gap-4 mb-8">
                <Link
                    href="/dashboard"
                    className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                </Link>
                <div>
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Account</p>
                    <h1 className="text-xl font-black italic uppercase">Settings</h1>
                </div>
            </header>

            {params?.message && (
                <div className={`mb-6 p-4 rounded-2xl text-xs font-bold uppercase tracking-wider text-center ${
                    params.message.toLowerCase().includes('error')
                        ? 'glass border-[var(--color-brand-danger)]/30 text-[var(--color-brand-danger)]'
                        : 'glass border-[var(--color-brand-primary)]/30 text-[var(--color-brand-primary)]'
                }`}>
                    {params.message}
                </div>
            )}

            {/* Profile info */}
            <div className="glass-dark rounded-[2.5rem] p-6 border-white/5 mb-6 flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gray-800 border border-gray-700 overflow-hidden shrink-0">
                    <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.full_name || 'User')}&background=D4FF00&color=000&bold=true`}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div>
                    <p className="font-black italic uppercase text-lg">{profile?.full_name || 'User'}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">{user.email}</p>
                </div>
            </div>

            {/* Edit form */}
            <form action={updateProfile} className="space-y-5">
                <FieldGroup icon={<User className="w-4 h-4 text-gray-500" />} label="Full Name">
                    <input
                        name="fullName"
                        defaultValue={profile?.full_name ?? ''}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm"
                    />
                </FieldGroup>

                <FieldGroup icon={<MapPin className="w-4 h-4 text-gray-500" />} label="Location">
                    <input
                        name="location"
                        defaultValue={profile?.location ?? ''}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm"
                    />
                </FieldGroup>

                <FieldGroup icon={<Target className="w-4 h-4 text-gray-500" />} label="Goal">
                    <select
                        name="goal"
                        defaultValue={profile?.goal ?? 'Build Muscle'}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                    >
                        <option value="Build Muscle">Build Muscle</option>
                        <option value="Lose Weight">Lose Weight</option>
                        <option value="Strength">Strength</option>
                    </select>
                </FieldGroup>

                <FieldGroup icon={<Calendar className="w-4 h-4 text-gray-500" />} label="Gym Routine">
                    <select
                        name="gymRoutine"
                        defaultValue={profile?.gym_routine ?? ''}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                    >
                        <option value="3 times a week">3 times a week</option>
                        <option value="4 times a week">4 times a week</option>
                        <option value="5 times a week">5 times a week</option>
                        <option value="Daily">Daily</option>
                    </select>
                </FieldGroup>

                <FieldGroup icon={<Clock className="w-4 h-4 text-gray-500" />} label="Gym Time">
                    <select
                        name="gymTime"
                        defaultValue={profile?.gym_time ?? ''}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                    >
                        <option value="Early Morning">Early Morning</option>
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Evening">Evening</option>
                        <option value="Late Night">Late Night</option>
                    </select>
                </FieldGroup>

                <FieldGroup icon={<Trophy className="w-4 h-4 text-gray-500" />} label="Experience">
                    <select
                        name="experienceLevel"
                        defaultValue={profile?.experience_level ?? 'Beginner'}
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                    >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </FieldGroup>

                <button
                    type="submit"
                    className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black uppercase italic flex items-center justify-center gap-2 lime-glow active:scale-95 transition-all"
                >
                    Save Changes
                </button>
            </form>

            {/* Sign Out — client-side so Supabase session cookies clear reliably */}
            <div className="mt-8 mb-4">
                <SignOutButton />
            </div>
        </div>
    )
}

function FieldGroup({
    icon,
    label,
    children,
}: {
    icon: React.ReactNode
    label: string
    children: React.ReactNode
}) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                {icon}
                {label}
            </label>
            {children}
        </div>
    )
}
