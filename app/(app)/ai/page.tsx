'use client'

import { useChat } from '@ai-sdk/react'
import { Zap, Send, Bot, User, Plus, Clock, Trash2, X, MessageSquare } from 'lucide-react'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { DefaultChatTransport } from 'ai'
import {
    createChat,
    getChat,
    updateChat,
    listChats,
    deleteChat,
    type Chat,
    type ChatMessage,
} from '@/lib/chat-db'

export default function AICoachPage() {
    const [activeChatId, setActiveChatId] = useState<string | null>(null)
    const [initialMessages, setInitialMessages] = useState<ChatMessage[]>([])
    const [chatList, setChatList] = useState<Chat[]>([])
    const [showHistory, setShowHistory] = useState(false)
    const [ready, setReady] = useState(false)

    // Load most recent chat or create one on mount
    useEffect(() => {
        async function init() {
            const chats = await listChats()
            setChatList(chats)

            if (chats.length > 0) {
                const latest = chats[0]
                setActiveChatId(latest.id)
                setInitialMessages(latest.messages)
            } else {
                const chat = await createChat()
                setActiveChatId(chat.id)
                setInitialMessages([])
                setChatList([chat])
            }
            setReady(true)
        }
        init()
    }, [])

    const handleNewChat = useCallback(async () => {
        const chat = await createChat()
        setInitialMessages([])
        setActiveChatId(chat.id)
        setChatList((prev) => [chat, ...prev])
        setShowHistory(false)
    }, [])

    const handleSelectChat = useCallback(async (id: string) => {
        const chat = await getChat(id)
        if (chat) {
            setInitialMessages(chat.messages)
            setActiveChatId(id)
        }
        setShowHistory(false)
    }, [])

    const handleDeleteChat = useCallback(async (id: string) => {
        await deleteChat(id)
        setChatList((prev) => prev.filter((c) => c.id !== id))

        if (id === activeChatId) {
            const remaining = chatList.filter((c) => c.id !== id)
            if (remaining.length > 0) {
                const next = remaining[0]
                setInitialMessages(next.messages)
                setActiveChatId(next.id)
            } else {
                const chat = await createChat()
                setInitialMessages([])
                setActiveChatId(chat.id)
                setChatList([chat])
            }
        }
    }, [activeChatId, chatList])

    const handleMessagesUpdate = useCallback((chatId: string, messages: ChatMessage[]) => {
        setChatList((prev) =>
            prev.map((c) => (c.id === chatId ? { ...c, messages, updatedAt: Date.now() } : c))
        )
    }, [])

    if (!ready || !activeChatId) {
        return (
            <div className="flex items-center justify-center h-screen bg-[var(--color-brand-dark-bg)]">
                <div className="w-8 h-8 rounded-xl bg-[var(--color-brand-primary)] animate-pulse flex items-center justify-center">
                    <Zap className="w-4 h-4 text-black fill-current" />
                </div>
            </div>
        )
    }

    return (
        <div className="flex flex-col h-screen bg-[var(--color-brand-dark-bg)]">
            {/* Header */}
            <header className="p-6 pb-4 border-b border-white/5 bg-[var(--color-brand-dark-bg)]/80 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[var(--color-brand-primary)] flex items-center justify-center shadow-[0_0_20px_rgba(212,255,0,0.2)]">
                        <Zap className="w-5 h-5 text-black fill-current" />
                    </div>
                    <div>
                        <h1 className="text-lg font-black italic uppercase tracking-tighter">SpotterAI Coach</h1>
                        <p className="text-[10px] text-[var(--color-brand-primary)] flex items-center gap-1 font-bold uppercase tracking-widest">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)] animate-pulse" />
                            Active
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleNewChat}
                        className="w-10 h-10 rounded-2xl bg-[var(--color-brand-primary)] flex items-center justify-center active:scale-90 transition-all"
                    >
                        <Plus className="w-5 h-5 text-black" />
                    </button>
                    <button
                        onClick={() => setShowHistory(true)}
                        className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center active:scale-90 transition-all"
                    >
                        <Clock className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
            </header>

            {/* Chat view — keyed to force remount on chat switch */}
            <ChatView
                key={activeChatId}
                chatId={activeChatId}
                initialMessages={initialMessages}
                onMessagesUpdate={handleMessagesUpdate}
            />

            {/* History drawer */}
            {showHistory && (
                <div className="fixed inset-0 z-50 flex flex-col">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowHistory(false)} />
                    <div className="relative mt-auto max-h-[70vh] bg-[var(--color-brand-dark-bg)] border-t border-white/10 rounded-t-[2rem] overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between p-6 pb-4 border-b border-white/5">
                            <h2 className="text-sm font-black italic uppercase tracking-tight">Chat History</h2>
                            <button onClick={() => setShowHistory(false)} className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center">
                                <X className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                        <div className="flex-1 overflow-y-auto scrollbar-hidden p-4 space-y-2">
                            {chatList.length === 0 && (
                                <p className="text-center text-gray-600 text-xs py-8">No chats yet</p>
                            )}
                            {chatList.map((chat) => (
                                <div
                                    key={chat.id}
                                    className={`flex items-center gap-3 p-4 rounded-2xl transition-all ${
                                        chat.id === activeChatId ? 'bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20' : 'bg-white/5 border border-white/5'
                                    }`}
                                >
                                    <button
                                        onClick={() => handleSelectChat(chat.id)}
                                        className="flex-1 flex items-center gap-3 text-left"
                                    >
                                        <MessageSquare className={`w-4 h-4 shrink-0 ${chat.id === activeChatId ? 'text-[var(--color-brand-primary)]' : 'text-gray-500'}`} />
                                        <div className="min-w-0">
                                            <p className={`text-xs font-black italic uppercase truncate ${chat.id === activeChatId ? 'text-[var(--color-brand-primary)]' : 'text-white'}`}>
                                                {chat.title}
                                            </p>
                                            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">
                                                {chat.messages.length} messages • {formatTimeAgo(chat.updatedAt)}
                                            </p>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => handleDeleteChat(chat.id)}
                                        className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center shrink-0 active:scale-90 transition-all"
                                    >
                                        <Trash2 className="w-3.5 h-3.5 text-gray-600" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function ChatView({
    chatId,
    initialMessages,
    onMessagesUpdate,
}: {
    chatId: string
    initialMessages: ChatMessage[]
    onMessagesUpdate: (chatId: string, messages: ChatMessage[]) => void
}) {
    const { messages, status, sendMessage } = useChat({
        chatId,
        initialMessages: initialMessages as any,
        transport: new DefaultChatTransport({ api: '/api/ai/chat' }),
    } as any)

    const [input, setInput] = useState('')
    const isLoading = status === 'submitted' || status === 'streaming'
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const prevMessageCountRef = useRef(initialMessages.length)

    // Persist messages to IndexedDB when they change
    useEffect(() => {
        if (messages.length === 0) return
        if (messages.length === prevMessageCountRef.current) return
        prevMessageCountRef.current = messages.length

        const serialized: ChatMessage[] = messages.map((m: any) => ({
            id: m.id,
            role: m.role,
            content: m.content || m.parts?.map((p: any) => p.type === 'text' ? p.text : '').join('') || '',
            parts: m.parts,
            createdAt: m.createdAt,
        }))

        // Auto-title from first user message
        const firstUserMsg = serialized.find((m) => m.role === 'user')
        const title = firstUserMsg
            ? firstUserMsg.content.slice(0, 40) + (firstUserMsg.content.length > 40 ? '…' : '')
            : 'New Chat'

        updateChat(chatId, serialized, title)
        onMessagesUpdate(chatId, serialized)
    }, [messages, chatId, onMessagesUpdate])

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim() || isLoading) return
        sendMessage({ text: input })
        setInput('')
    }

    return (
        <>
            <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/5 flex items-center justify-center mb-6">
                            <Bot className="w-10 h-10 text-gray-700" />
                        </div>
                        <h2 className="text-xl font-black italic uppercase mb-2">How can I help you?</h2>
                        <p className="text-gray-500 text-sm max-w-xs font-medium lowercase italic">Ask me to adjust your routine, suggest exercises, or check your progress.</p>
                    </div>
                )}

                {messages.map((m: any) => (
                    <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex gap-3 max-w-[90%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                            <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-white/10' : 'bg-[var(--color-brand-primary)]'
                                }`}>
                                {m.role === 'user' ? <User className="w-4 h-4 text-white" /> : <Zap className="w-4 h-4 text-black fill-current" />}
                            </div>
                            <div
                                className={`rounded-[1.5rem] p-4 text-sm font-medium ${m.role === 'user'
                                        ? 'bg-white/5 border border-white/5 text-white rounded-tr-none'
                                        : 'glass text-white rounded-tl-none border-white/10'
                                    }`}
                            >
                                <div className="prose prose-invert prose-sm max-w-none leading-relaxed prose-p:my-1 prose-headings:text-white prose-strong:text-[var(--color-brand-primary)]">
                                    <ReactMarkdown>{
                                        m.content ||
                                        m.parts?.map((p: any) => p.type === 'text' ? p.text : '').join('') ||
                                        ''
                                    }</ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="flex gap-3 max-w-[90%]">
                            <div className="w-8 h-8 rounded-xl shrink-0 bg-[var(--color-brand-primary)] flex items-center justify-center animate-pulse">
                                <Zap className="w-4 h-4 text-black fill-current" />
                            </div>
                            <div className="glass p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5 border-white/10">
                                <div className="w-1.5 h-1.5 bg-[var(--color-brand-primary)] rounded-full animate-bounce" />
                                <div className="w-1.5 h-1.5 bg-[var(--color-brand-primary)] rounded-full animate-bounce [animation-delay:0.2s]" />
                                <div className="w-1.5 h-1.5 bg-[var(--color-brand-primary)] rounded-full animate-bounce [animation-delay:0.4s]" />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="fixed bottom-[88px] left-0 right-0 p-6 pointer-events-none">
                <form
                    onSubmit={handleSubmit}
                    className="max-w-md mx-auto relative flex items-center glass border border-white/10 rounded-full p-2 pr-2 shadow-2xl pointer-events-auto"
                >
                    <input
                        className="flex-1 bg-transparent px-5 py-3 outline-none text-white text-sm placeholder:text-gray-600 font-medium"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Say something to SpotterAI..."
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="w-12 h-12 rounded-full bg-[var(--color-brand-primary)] flex items-center justify-center text-black shrink-0 disabled:opacity-50 transition-all hover:scale-105 active:scale-95 lime-glow"
                    >
                        <Send className="w-5 h-5 ml-0.5" />
                    </button>
                </form>
            </div>
        </>
    )
}

function formatTimeAgo(timestamp: number): string {
    const diff = Date.now() - timestamp
    const minutes = Math.floor(diff / 60000)
    if (minutes < 1) return 'just now'
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
}
