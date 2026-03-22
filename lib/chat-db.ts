import { openDB, type DBSchema, type IDBPDatabase } from 'idb'

export interface ChatMessage {
    id: string
    role: 'user' | 'assistant' | 'system'
    content: string
    parts?: { type: string; text?: string }[]
    createdAt?: string
}

export interface Chat {
    id: string
    title: string
    messages: ChatMessage[]
    createdAt: number
    updatedAt: number
}

interface ChatDB extends DBSchema {
    chats: {
        key: string
        value: Chat
        indexes: { 'by-updated': number }
    }
}

let dbPromise: Promise<IDBPDatabase<ChatDB>> | null = null

/** IndexedDB allows only one write transaction at a time — serialize all mutating ops. */
let writeChain: Promise<void> = Promise.resolve()

function enqueueWrite<T>(fn: () => Promise<T>): Promise<T> {
    const run = writeChain.then(fn)
    writeChain = run.then(
        () => {},
        () => {}
    )
    return run
}

function getChatDB() {
    if (typeof window === 'undefined') return null

    if (!dbPromise) {
        dbPromise = openDB<ChatDB>('spotterai-chats', 1, {
            upgrade(db) {
                const store = db.createObjectStore('chats', { keyPath: 'id' })
                store.createIndex('by-updated', 'updatedAt')
            },
        })
    }
    return dbPromise
}

export async function createChat(): Promise<Chat> {
    const chat: Chat = {
        id: crypto.randomUUID(),
        title: 'New Chat',
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
    }

    const db = await getChatDB()
    if (db) {
        await enqueueWrite(() => db.put('chats', chat))
    }
    return chat
}

export async function getChat(id: string): Promise<Chat | undefined> {
    const db = await getChatDB()
    if (!db) return undefined
    return db.get('chats', id)
}

export async function updateChat(id: string, messages: ChatMessage[], title?: string): Promise<void> {
    const db = await getChatDB()
    if (!db) return

    await enqueueWrite(async () => {
        const chat = await db.get('chats', id)
        if (!chat) return

        chat.messages = messages
        chat.updatedAt = Date.now()
        if (title) chat.title = title

        await db.put('chats', chat)
    })
}

export async function listChats(): Promise<Chat[]> {
    const db = await getChatDB()
    if (!db) return []

    const all = await db.getAll('chats')
    return all.sort((a, b) => b.updatedAt - a.updatedAt)
}

export async function deleteChat(id: string): Promise<void> {
    const db = await getChatDB()
    if (!db) return
    await enqueueWrite(() => db.delete('chats', id))
}
