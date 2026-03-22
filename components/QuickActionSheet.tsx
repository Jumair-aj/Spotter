'use client'

import { Play, Plus, Zap, Dumbbell, X } from 'lucide-react'
import Link from 'next/link'

export function QuickActionSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-6 pb-32">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
                aria-hidden
            />

            <div className="relative w-full max-w-md bg-[#111827]/80 backdrop-blur-[30px] rounded-[3rem] p-8 border border-white/10 shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-black italic uppercase tracking-tighter text-white">Quick Action</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                        aria-label="Close"
                    >
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <ActionButton
                        href="/workout"
                        icon={<Play className="w-6 h-6 text-black fill-current" />}
                        label="Start Workout"
                        primary
                        onClick={onClose}
                    />
                    <ActionButton
                        href="/workout"
                        icon={<Plus className="w-6 h-6 text-[var(--color-brand-primary)]" />}
                        label="Quick Log"
                        onClick={onClose}
                    />
                    <ActionButton
                        href="/ai"
                        icon={<Zap className="w-6 h-6 text-[var(--color-brand-primary)]" />}
                        label="Ask AI Coach"
                        onClick={onClose}
                    />
                    <ActionButton
                        href="/workout/custom"
                        icon={<Dumbbell className="w-6 h-6 text-[var(--color-brand-primary)]" />}
                        label="Custom Workout"
                        onClick={onClose}
                    />
                </div>
            </div>
        </div>
    )
}

function ActionButton({
    href,
    icon,
    label,
    primary = false,
    onClick,
}: {
    href: string
    icon: React.ReactNode
    label: string
    primary?: boolean
    onClick: () => void
}) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className={`flex flex-col items-center justify-center gap-3 p-6 rounded-[2rem] border transition-all active:scale-95 ${
                primary
                    ? 'bg-[var(--color-brand-primary)] border-[var(--color-brand-primary)] shadow-[0_10px_30px_rgba(212,255,0,0.2)]'
                    : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
        >
            <div className={`${primary ? 'scale-110' : ''}`}>{icon}</div>
            <span
                className={`text-[10px] font-black uppercase italic tracking-tighter text-center ${
                    primary ? 'text-black' : 'text-gray-400'
                }`}
            >
                {label}
            </span>
        </Link>
    )
}
