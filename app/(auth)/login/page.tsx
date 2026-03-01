import Link from 'next/link'
import { Dumbbell, Mail, Lock, User } from 'lucide-react'
import { login, signInWithGoogle, signInWithApple } from './actions'

export default function LoginPage({
    searchParams,
}: {
    searchParams: { message: string }
}) {
    return (
        <div className="bg-[var(--color-brand-dark-surface)] border border-[var(--color-brand-dark-border)] p-8 rounded-[2.5rem] shadow-2xl relative max-w-md w-full mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-black text-white mb-2">Welcome Back</h1>
                <p className="text-gray-500 text-sm font-medium">Log in to your account</p>
            </div>

            <div className="flex flex-col gap-3 mb-8">
                <form>
                    <button
                        formAction={signInWithGoogle}
                        className="w-full h-12 rounded-2xl bg-white text-black font-black hover:bg-gray-100 transition-all flex items-center justify-center gap-3 text-sm active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                fill="#4285F4"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="#34A853"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="#FBBC05"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                            />
                            <path
                                fill="#EA4335"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Google
                    </button>
                </form>

                <form>
                    <button
                        formAction={signInWithApple}
                        className="w-full h-12 rounded-2xl bg-black text-white border border-white/10 font-black hover:bg-neutral-900 transition-all flex items-center justify-center gap-3 text-sm active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M17.05 20.28c-.98.95-2.05 1.72-3.23 1.72-1.13 0-1.46-.71-2.77-.71-1.32 0-1.7.69-2.77.71-1.15.02-2.31-.85-3.32-1.78C3.12 18.53 2 16.03 2 13.56c0-3.92 2.53-6 5.01-6 1.28 0 2.3.83 3.09.83.74 0 1.93-.89 3.33-.89 1.44 0 3.12.78 4.14 2-.85.52-1.4 1.48-1.4 2.57 0 1.34.8 2.25 1.9 2.76-.32.9-.84 1.76-1.02 2zm-1.8-13.84c0-1.13-.92-2.39-2.1-2.39-.07 0-.14 0-.2.01C13.2 5.56 14.15 6.66 14.15 7.85c0 1.05-.88 2.19-2 2.19.03 0 .1 0 .17-.01 1.25-.09 2.93-1.18 2.93-3.59z" />
                        </svg>
                        Apple
                    </button>
                </form>
            </div>

            <div className="relative flex items-center my-8">
                <div className="flex-grow border-t border-white/5"></div>
                <span className="flex-shrink mx-4 text-[10px] font-black text-gray-700 uppercase tracking-[0.2em]">OR</span>
                <div className="flex-grow border-t border-white/5"></div>
            </div>

            <form className="flex-1 flex flex-col w-full justify-center gap-5 text-foreground">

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
                    <div className="flex justify-between items-center ml-1">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest" htmlFor="password">
                            Password
                        </label>
                        <Link href="/login" className="text-[10px] font-bold text-[var(--color-brand-primary)] uppercase tracking-widest hover:underline">
                            Forgot?
                        </Link>
                    </div>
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

                <div className="flex flex-col gap-4 mt-4">
                    <button
                        formAction={login}
                        className="w-full h-14 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 lime-glow active:scale-95"
                    >
                        <Dumbbell className="w-5 h-5" />
                        Sign In
                    </button>

                    <p className="text-center text-gray-500 text-xs font-medium mt-2">
                        Don't have an account?{' '}
                        <Link href="/signup" className="text-[var(--color-brand-primary)] font-bold hover:underline">
                            Create Account
                        </Link>
                    </p>
                </div>

            </form>
        </div>
    )
}
