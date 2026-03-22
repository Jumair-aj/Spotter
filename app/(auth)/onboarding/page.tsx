import { Dumbbell, User, Target, Trophy, Calendar, Clock, Wrench, Shield } from 'lucide-react'
import { completeOnboarding } from './actions'

export default async function OnboardingPage({
    searchParams,
}: {
    searchParams: Promise<{ message: string }>
}) {
    const params = await searchParams
    return (
        <div className="bg-[var(--color-brand-dark-surface)] border border-[var(--color-brand-dark-border)] p-8 rounded-[2.5rem] shadow-2xl relative max-w-lg w-full mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2 italic uppercase">Build Your Profile</h1>
                <p className="text-gray-500 text-sm font-medium">This powers your AI coach. Every field matters.</p>
            </div>

            <form action={completeOnboarding} className="flex flex-col gap-5">
                {/* Full Name */}
                <Field icon={<User className="w-4 h-4 text-gray-500" />} label="Full Name">
                    <input
                        className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                        name="fullName"
                        placeholder="Your name"
                        required
                        type="text"
                    />
                </Field>

                {/* Goal */}
                <Field icon={<Target className="w-4 h-4 text-gray-500" />} label="Primary Goal">
                    <select className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none" name="goal" required>
                        <option value="">What are you training for?</option>
                        <option value="Build Muscle">Build Muscle</option>
                        <option value="Lose Weight">Lose Fat</option>
                        <option value="Strength">Strength</option>
                        <option value="General Fitness">General Fitness</option>
                    </select>
                </Field>

                {/* Experience */}
                <Field icon={<Trophy className="w-4 h-4 text-gray-500" />} label="Experience Level">
                    <select className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none" name="experienceLevel" required>
                        <option value="">How long have you been training?</option>
                        <option value="Beginner">Beginner (0–6 months)</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </Field>

                {/* Training Days */}
                <Field icon={<Calendar className="w-4 h-4 text-gray-500" />} label="Training Days Per Week">
                    <div className="flex gap-2">
                        {[2, 3, 4, 5, 6].map(n => (
                            <label key={n} className="flex-1">
                                <input type="radio" name="weeklyFrequency" value={n} className="peer sr-only" required />
                                <div className="text-center py-3 rounded-2xl border border-white/5 bg-[var(--color-brand-dark-bg)] text-sm font-black italic text-gray-500 peer-checked:border-[var(--color-brand-primary)] peer-checked:text-[var(--color-brand-primary)] cursor-pointer transition-all">
                                    {n}
                                </div>
                            </label>
                        ))}
                    </div>
                </Field>

                {/* Session Duration */}
                <Field icon={<Clock className="w-4 h-4 text-gray-500" />} label="Session Duration">
                    <div className="flex gap-2">
                        {[{ v: 30, l: '30 min' }, { v: 45, l: '45 min' }, { v: 60, l: '60+ min' }].map(opt => (
                            <label key={opt.v} className="flex-1">
                                <input type="radio" name="sessionDuration" value={opt.v} className="peer sr-only" required />
                                <div className="text-center py-3 rounded-2xl border border-white/5 bg-[var(--color-brand-dark-bg)] text-xs font-black italic uppercase text-gray-500 peer-checked:border-[var(--color-brand-primary)] peer-checked:text-[var(--color-brand-primary)] cursor-pointer transition-all">
                                    {opt.l}
                                </div>
                            </label>
                        ))}
                    </div>
                </Field>

                {/* Equipment */}
                <Field icon={<Wrench className="w-4 h-4 text-gray-500" />} label="Equipment Access">
                    <select className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none" name="equipmentAccess" required>
                        <option value="">Where do you train?</option>
                        <option value="Full Gym">Full Gym</option>
                        <option value="Dumbbells Only">Dumbbells Only</option>
                        <option value="Home Minimal">Home Minimal</option>
                    </select>
                </Field>

                {/* Preferred Time (optional) */}
                <Field icon={<Clock className="w-4 h-4 text-gray-500" />} label="Preferred Time (optional)">
                    <select className="w-full rounded-2xl px-4 py-3.5 bg-[var(--color-brand-dark-bg)] border border-white/5 text-white focus:border-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none" name="gymTime">
                        <option value="">No preference</option>
                        <option value="Early Morning">Early Morning</option>
                        <option value="Morning">Morning</option>
                        <option value="Afternoon">Afternoon</option>
                        <option value="Evening">Evening</option>
                        <option value="Late Night">Late Night</option>
                    </select>
                </Field>

                {/* Injuries */}
                <Field icon={<Shield className="w-4 h-4 text-gray-500" />} label="Injuries / Limitations (optional)">
                    <div className="flex flex-wrap gap-2">
                        {['Knee', 'Shoulder', 'Back', 'Wrist'].map(area => (
                            <label key={area} className="cursor-pointer">
                                <input type="checkbox" name="limitations" value={area} className="peer sr-only" />
                                <div className="px-4 py-2.5 rounded-2xl border border-white/5 bg-[var(--color-brand-dark-bg)] text-xs font-black italic uppercase text-gray-500 peer-checked:border-[var(--color-brand-danger)] peer-checked:text-[var(--color-brand-danger)] transition-all">
                                    {area}
                                </div>
                            </label>
                        ))}
                    </div>
                </Field>

                <button
                    type="submit"
                    className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 lime-glow active:scale-95 uppercase italic mt-2"
                >
                    <Dumbbell className="w-5 h-5" />
                    Let's Go
                </button>

                {params?.message && (
                    <p className="p-4 glass border-[var(--color-brand-danger)]/30 rounded-2xl text-[var(--color-brand-danger)] text-center text-xs font-bold uppercase tracking-wider">
                        {params.message}
                    </p>
                )}
            </form>
        </div>
    )
}

function Field({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1 flex items-center gap-2">
                {icon} {label}
            </label>
            {children}
        </div>
    )
}
