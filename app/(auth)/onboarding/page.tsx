import { Dumbbell, User, MapPin, Calendar, Clock, Trophy } from 'lucide-react'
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
                <h1 className="text-3xl font-black text-white mb-2 italic uppercase">Personalize Your Journey</h1>
                <p className="text-gray-500 text-sm font-medium">Tell us a bit about yourself to get started</p>
            </div>

            <form action={completeOnboarding} className="flex-1 flex flex-col w-full justify-center gap-6 text-foreground">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="fullName">
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                                name="fullName"
                                placeholder="Steve-O"
                                required
                                type="text"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="location">
                            Location
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                            <input
                                className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                                name="location"
                                placeholder="Venice Beach, CA"
                                required
                                type="text"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="gymRoutine">
                        Gym Routine
                    </label>
                    <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                            name="gymRoutine"
                            required
                        >
                            <option value="">Select your routine</option>
                            <option value="3 times a week">3 times a week</option>
                            <option value="4 times a week">4 times a week</option>
                            <option value="5 times a week">5 times a week</option>
                            <option value="Daily">Daily</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="gymTime">
                        Time of Gym
                    </label>
                    <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                            name="gymTime"
                            required
                        >
                            <option value="">Select your preferred time</option>
                            <option value="Early Morning">Early Morning</option>
                            <option value="Morning">Morning</option>
                            <option value="Afternoon">Afternoon</option>
                            <option value="Evening">Evening</option>
                            <option value="Late Night">Late Night</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="experienceLevel">
                        Experience Level
                    </label>
                    <div className="relative">
                        <Trophy className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm appearance-none"
                            name="experienceLevel"
                            required
                        >
                            <option value="">Are you advance or starting?</option>
                            <option value="Beginner">I'm Starting (Beginner)</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced (Pro)</option>
                        </select>
                    </div>
                </div>

                <div className="flex flex-col gap-4 mt-4">
                    <button
                        type="submit"
                        className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 lime-glow active:scale-95 uppercase italic"
                    >
                        <Dumbbell className="w-5 h-5" />
                        Complete Profile
                    </button>
                </div>

                {params?.message && (
                    <p className="mt-4 p-4 glass border-[var(--color-brand-danger)]/30 rounded-2xl text-[var(--color-brand-danger)] text-center text-xs font-bold uppercase tracking-wider">
                        {params.message}
                    </p>
                )}
            </form>
        </div>
    )
}
