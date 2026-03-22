import Link from "next/link";
import { Activity, Dumbbell, Zap, ArrowRight, User } from "lucide-react";

export default function MarketingPage() {
    return (
        <div className="flex-1 flex flex-col relative min-h-screen overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-105"
                style={{ backgroundImage: "url('/hero-bg.png')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
            </div>

            <main className="flex-1 flex flex-col items-center justify-between px-6 z-10 py-12">
                {/* Top Section */}
                <div className="w-full max-w-lg mt-12 space-y-8">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="SpotterAI Logo" className="w-12 h-12 object-contain" />
                        <span className="text-2xl font-black text-white tracking-widest uppercase italic">SpotterAI</span>
                    </div>
                    <h1 className="text-6xl sm:text-8xl font-black tracking-tighter text-white leading-[0.9]">
                        REACH<br />
                        <span className="text-[var(--color-brand-primary)]">YOUR</span><br />
                        GOALS
                    </h1>
                </div>

                {/* Bottom Section with Glass Card */}
                <div className="w-full max-w-sm mb-8 space-y-10">
                    <div className="glass-dark p-8 rounded-[2.5rem] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4">
                            <div className="w-10 h-10 rounded-xl glass flex items-center justify-center">
                                <Activity className="w-5 h-5 text-[var(--color-brand-primary)]" />
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-3">Track your progress</h2>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Record your workouts, track personal records, and visualize your improvements over time.
                        </p>

                        {/* Dot indicator mockup */}
                        <div className="flex gap-1.5 justify-center">
                            <div className="h-1 w-4 rounded-full bg-[var(--color-brand-primary)]" />
                            <div className="h-1 w-1.5 rounded-full bg-gray-700" />
                            <div className="h-1 w-1.5 rounded-full bg-gray-700" />
                            <div className="h-1 w-1.5 rounded-full bg-gray-700" />
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <Link
                            href="/dashboard"
                            className="flex-1 h-16 rounded-2xl bg-[var(--color-brand-primary)] text-black font-black text-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 lime-glow active:scale-95"
                        >
                            Get started <ArrowRight className="w-5 h-5" />
                        </Link>

                        <div className="text-gray-500 text-sm font-medium">or</div>

                        <Link
                            href="/login"
                            className="flex items-center gap-2 text-white font-bold hover:text-[var(--color-brand-primary)] transition-colors"
                        >
                            <User className="w-5 h-5" />
                            Login
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}
