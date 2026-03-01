import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

interface SpotterDB extends DBSchema {
    sync_queue: {
        key: string;
        value: {
            id: string;
            action: 'INSERT_SET' | 'UPDATE_WORKOUT' | 'FINISH_WORKOUT';
            payload: any;
            timestamp: number;
        };
    };
    workout_cache: {
        key: string; // workout date or id
        value: any;
    }
}

let dbPromise: Promise<IDBPDatabase<SpotterDB>> | null = null;

export function getDB() {
    if (typeof window === 'undefined') return null; // No IDB on server

    if (!dbPromise) {
        dbPromise = openDB<SpotterDB>('spotterai-db', 1, {
            upgrade(db) {
                db.createObjectStore('sync_queue', { keyPath: 'id' });
                db.createObjectStore('workout_cache', { keyPath: 'id' });
            },
        });
    }
    return dbPromise;
}

export async function addToSyncQueue(action: 'INSERT_SET' | 'UPDATE_WORKOUT' | 'FINISH_WORKOUT', payload: any) {
    const db = await getDB();
    if (!db) return;

    const id = crypto.randomUUID();
    await db.put('sync_queue', {
        id,
        action,
        payload,
        timestamp: Date.now(),
    });

    // Attempt sync immediately, but if it fails, the service worker will handle it when back online
    triggerSync();
}

export async function getSyncQueue() {
    const db = await getDB();
    if (!db) return [];
    return await db.getAll('sync_queue');
}

export async function removeFromSyncQueue(id: string) {
    const db = await getDB();
    if (!db) return;
    await db.delete('sync_queue', id);
}

// Minimal sync trigger - in production use background sync API via Service Worker
export function triggerSync() {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator && 'SyncManager' in window) {
        navigator.serviceWorker.ready.then(registration => {
            try {
                // @ts-ignore
                registration.sync.register('spotter-sync');
            } catch (err) {
                console.warn('Background sync could not be registered', err);
                // Fallback to manual sync attempt
                processSyncQueueManual();
            }
        });
    } else {
        processSyncQueueManual();
    }
}

async function processSyncQueueManual() {
    if (typeof window === 'undefined' || !navigator.onLine) return;

    const queue = await getSyncQueue();
    if (queue.length === 0) return;

    console.log(`Manually syncing ${queue.length} items from offline queue...`);
    // Iterate queue, call Server Actions/API, then remove on success.
    // For now we just mock clearing it to avoid infinite loops without a real backend connection yet.
    for (const item of queue) {
        await removeFromSyncQueue(item.id);
    }
}
