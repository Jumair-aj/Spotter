'use client'

import { useState, useEffect } from 'react'
import { addToSyncQueue, getSyncQueue, triggerSync } from '@/offline/indexeddb'

export function useOfflineSync() {
    const [isOnline, setIsOnline] = useState(typeof window !== 'undefined' ? navigator.onLine : true)
    const [pendingSyncs, setPendingSyncs] = useState<number>(0)

    useEffect(() => {
        // Check initial queue
        const checkQueue = async () => {
            const q = await getSyncQueue();
            setPendingSyncs(q.length);
        }
        checkQueue();

        const handleOnline = () => {
            setIsOnline(true)
            triggerSync() // Trigger the DB to process queue

            // Artificial delay to wait for sync to process before updating count in UI
            setTimeout(checkQueue, 2000);
        }

        const handleOffline = () => setIsOnline(false)

        window.addEventListener('online', handleOnline)
        window.addEventListener('offline', handleOffline)

        return () => {
            window.removeEventListener('online', handleOnline)
            window.removeEventListener('offline', handleOffline)
        }
    }, [])

    const logAction = async (action: 'INSERT_SET' | 'UPDATE_WORKOUT' | 'FINISH_WORKOUT', payload: any) => {
        // If we're offline (or even if online, as a fallback queue), push to IndexedDB
        await addToSyncQueue(action, payload)

        // Refresh count
        const q = await getSyncQueue();
        setPendingSyncs(q.length);
    }

    return { isOnline, pendingSyncs, logAction }
}
