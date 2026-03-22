'use client'

import Link from 'next/link'
import {
    X,
    Home,
    Dumbbell,
    Layers,
    MessageCircle,
    BarChart3,
    Settings,
    LogOut,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'

const menuLinks: { href: string; label: string; icon: typeof Home }[] = [
    { href: '/dashboard', label: 'Home', icon: Home },
    { href: '/workout', label: 'Train', icon: Dumbbell },
    { href: '/workout/custom', label: 'Custom workout', icon: Layers },
    { href: '/ai', label: 'AI Coach', icon: MessageCircle },
    { href: '/progress', label: 'Progress', icon: BarChart3 },
    { href: '/settings', label: 'Settings', icon: Settings },
]

export function MoreMenuSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [signingOut, setSigningOut] = useState(false)

    async function handleSignOut() {
        setSigningOut(true)
        const supabase = createClient()
        await supabase.auth.signOut()
        window.location.href = '/login'
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-6 pb-32">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
                aria-hidden
            />

            <div
                className="relative w-full max-w-md max-h-[min(85vh,520px)] flex flex-col bg-[#111827]/90 backdrop-blur-[30px] rounded-[2.5rem] border border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 duration-300"
                role="dialog"
                aria-label="More menu"
            >
                <div className="flex justify-between items-center p-6 pb-4 shrink-0 border-b border-white/5">
                    <h2 className="text-lg font-black italic uppercase tracking-tighter text-white">Menu</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                        aria-label="Close menu"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <nav className="overflow-y-auto px-4 pt-2 pb-4 flex flex-col gap-1">
                    {menuLinks.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            onClick={onClose}
                            className="flex items-center gap-4 px-4 py-3.5 rounded-2xl text-white hover:bg-white/[0.06] active:scale-[0.99] transition-all border border-transparent hover:border-white/5"
                        >
                            <Icon className="w-5 h-5 text-[var(--color-brand-primary)] shrink-0" />
                            <span className="text-sm font-bold uppercase italic tracking-tight">{label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 pt-2 border-t border-white/5 shrink-0">
                    <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={signingOut}
                        className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 font-black uppercase italic text-sm hover:bg-red-500/15 transition-all disabled:opacity-50"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        {signingOut ? 'Signing out…' : 'Sign out'}
                    </button>
                </div>
            </div>
        </div>
    )
}
