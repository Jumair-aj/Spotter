import Link from 'next/link'
import { Dumbbell, User, Mail, Lock } from 'lucide-react'
import { signup, signInWithGoogle, signInWithApple } from '../login/actions'

export default function SignupPage({
    searchParams,
}: {
    searchParams: { message: string }
}) {
    return (
        <div className="bg-[var(--color-brand-dark-surface)] border border-[var(--color-brand-dark-border)] p-8 rounded-[2.5rem] shadow-2xl relative max-w-md w-full mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2">Create Account</h1>
                <p className="text-gray-500 text-sm font-medium">Join SpotterAI and reach your goals</p>
            </div>

            <form className="flex-1 flex flex-col w-full justify-center gap-5 text-foreground">
                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="name">
                        Full Name
                    </label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                            name="name"
                            placeholder="John Doe"
                            required
                            type="text"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="email">
                        Email Address
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                            name="email"
                            placeholder="you@example.com"
                            required
                            type="email"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="password">
                        Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1" htmlFor="confirmPassword">
                        Confirm Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            className="w-full rounded-2xl px-12 py-3.5 bg-black border border-white/5 text-white focus:border-[var(--color-brand-primary)] focus:ring-1 focus:ring-[var(--color-brand-primary)] transition-all outline-none text-sm placeholder:text-gray-700"
                            type="password"
                            name="confirmPassword"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-4 mt-4">
                    <button
                        formAction={signup}
                        className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 lime-glow active:scale-95"
                    >
                        <Dumbbell className="w-5 h-5" />
                        Create Account
                    </button>

                    <p className="text-center text-gray-500 text-xs font-medium mt-2">
                        Already have an account?{' '}
                        <Link href="/login" className="text-[var(--color-brand-primary)] font-bold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>

            </form>
        </div>
    )
}
