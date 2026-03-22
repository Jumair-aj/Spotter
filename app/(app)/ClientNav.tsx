'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Home, Dumbbell, MessageCircle, MoreVertical, Zap } from 'lucide-react'
import { MoreMenuSheet } from '@/components/MoreMenuSheet'
import { QuickActionSheet } from '@/components/QuickActionSheet'

export function ClientNav() {
    const [moreOpen, setMoreOpen] = useState(false)
    const [quickOpen, setQuickOpen] = useState(false)
    const pathname = usePathname()

    const moreActive =
        pathname.startsWith('/settings') ||
        pathname.includes('/workout/custom')

    return (
        <>
            {/* Floating Bottom Navigation */}
            <div className="fixed bottom-8 left-6 right-6 z-50">
                <nav className="bg-white/[0.03] backdrop-blur-2xl p-2 px-4 rounded-[2.5rem] flex justify-between items-center shadow-[0_8px_32px_rgba(0,0,0,0.4),0_-8px_30px_rgba(212,255,0,0.04)] border border-white/[0.08] relative overflow-hidden">
                    {/* Subtle inner highlight */}
                    <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-b from-white/[0.06] to-transparent pointer-events-none" />

                    <NavLink href="/dashboard" icon={<Home className="w-5 h-5" />} label="Home" active={pathname === '/dashboard'} />
                    <NavLink
                        href="/workout"
                        icon={<Dumbbell className="w-5 h-5" />}
                        label="Train"
                        active={pathname.startsWith('/workout') && !pathname.startsWith('/workout/custom')}
                    />

                    <button
                        type="button"
                        onClick={() => setQuickOpen(true)}
                        className="relative -top-1 w-12 h-12 rounded-2xl bg-[var(--color-brand-primary)] shadow-[0_0_20px_rgba(212,255,0,0.2)] flex items-center justify-center transform hover:scale-110 active:scale-90 transition-all lime-glow"
                        aria-label="Quick actions"
                    >
                        <Zap className="w-5 h-5 text-black fill-current" />
                    </button>

                    <NavLink href="/ai" icon={<MessageCircle className="w-5 h-5" />} label="Coach" active={pathname.startsWith('/ai')} />

                    <button
                        type="button"
                        onClick={() => setMoreOpen(true)}
                        className={`relative flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 min-w-[3.25rem] ${
                            moreActive ? 'bg-white/[0.08]' : ''
                        }`}
                        aria-label="Open menu"
                        aria-expanded={moreOpen}
                    >
                        <div
                            className={`transition-colors duration-300 ${
                                moreActive ? 'text-[var(--color-brand-primary)]' : 'text-gray-500 hover:text-white'
                            }`}
                        >
                            <MoreVertical className="w-5 h-5" />
                        </div>
                        <span
                            className={`text-[8px] font-black uppercase italic tracking-tighter transition-colors duration-300 ${
                                moreActive ? 'text-[var(--color-brand-primary)]' : 'text-gray-600'
                            }`}
                        >
                            More
                        </span>
                    </button>
                </nav>
            </div>

            <QuickActionSheet isOpen={quickOpen} onClose={() => setQuickOpen(false)} />
            <MoreMenuSheet isOpen={moreOpen} onClose={() => setMoreOpen(false)} />
        </>
    )
}

function NavLink({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
    return (
        <Link
            href={href}
            className={`relative flex flex-col items-center gap-1 p-2 rounded-2xl transition-all duration-300 ${
                active ? 'bg-white/[0.08]' : ''
            }`}
        >
            <div className={`transition-colors duration-300 ${
                active ? 'text-[var(--color-brand-primary)]' : 'text-gray-500 hover:text-white'
            }`}>
                {icon}
            </div>
            <span className={`text-[8px] font-black uppercase italic tracking-tighter transition-colors duration-300 ${
                active ? 'text-[var(--color-brand-primary)]' : 'text-gray-600'
            }`}>
                {label}
            </span>
        </Link>
    )
}
