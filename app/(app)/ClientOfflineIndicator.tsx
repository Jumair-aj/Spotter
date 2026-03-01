'use client'

import { useOfflineSync } from '@/hooks/use-offline-sync'
import { WifiOff, CloudUpload } from 'lucide-react'

export function ClientOfflineIndicator() {
    const { isOnline, pendingSyncs } = useOfflineSync()

    if (isOnline && pendingSyncs === 0) return null;

    return (
        <div className="absolute top-[60px] whitespace-nowrap bg-[var(--color-brand-dark-surface)] border border-[var(--color-brand-dark-border)] px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
            {!isOnline ? (
                <>
                    <WifiOff className="w-3 h-3 text-[var(--color-brand-warning)]" />
                    <span className="text-[10px] text-[var(--color-brand-warning)] font-bold uppercase tracking-wider">Offline</span>
                </>
            ) : (
                <>
                    <CloudUpload className="w-3 h-3 text-[var(--color-brand-accent)] animate-pulse" />
                    <span className="text-[10px] text-[var(--color-brand-accent)] font-bold uppercase tracking-wider">Syncing {pendingSyncs}</span>
                </>
            )}
        </div>
    )
}
