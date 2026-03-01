'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Home, Activity, Zap, Calendar } from 'lucide-react'
import { QuickActionSheet } from '@/components/QuickActionSheet'

export function ClientNav() {
    const [isActionSheetOpen, setIsActionSheetOpen] = useState(false)

    return (
        <>
            {/* Floating Bottom Navigation - Apple Style Glassmorphism */}
            <div className="fixed bottom-8 left-6 right-6 z-50">
                <nav className="bg-[#111827]/60 backdrop-blur-[20px] p-2 px-4 rounded-[2.5rem] flex justify-between items-center shadow-2xl border border-white/5 relative overflow-hidden">
                    <NavLink href="/dashboard" icon={<Home className="w-5 h-5" />} label="Home" />
                    <NavLink href="/workout" icon={<Activity className="w-5 h-5" />} label="Work" />

                    {/* Quick Action FAB */}
                    <button
                        onClick={() => setIsActionSheetOpen(true)}
                        className="relative -top-1 w-12 h-12 rounded-2xl bg-[var(--color-brand-primary)] shadow-[0_0_20px_rgba(212,255,0,0.2)] flex items-center justify-center transform hover:scale-110 active:scale-90 transition-all lime-glow"
                    >
                        <Zap className="w-5 h-5 text-black fill-current" />
                    </button>

                    <NavLink href="/ai" icon={<Zap className="w-5 h-5" />} label="AI" />
                    <NavLink href="/progress" icon={<Calendar className="w-5 h-5" />} label="Stats" />
                </nav>
            </div>

            <QuickActionSheet
                isOpen={isActionSheetOpen}
                onClose={() => setIsActionSheetOpen(false)}
            />
        </>
    )
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="flex flex-col items-center gap-1 p-2 group transition-all duration-300"
        >
            <div className="text-gray-500 group-hover:text-white transition-colors duration-300">
                {icon}
            </div>
            <span className="text-[8px] font-black uppercase italic tracking-tighter text-gray-600 group-hover:text-[var(--color-brand-primary)] transition-colors">
                {label}
            </span>
        </Link>
    )
}
