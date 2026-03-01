'use client'

import { useChat } from '@ai-sdk/react'
import { Zap, Send, Activity, Bot, User } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { DefaultChatTransport } from 'ai'

export default function AICoachPage() {
    const { messages, status, sendMessage } = useChat({
        transport: new DefaultChatTransport({ api: '/api/ai/chat' }),
    } as any)

    const [input, setInput] = useState('')
    const isLoading = status === 'submitted' || status === 'streaming'

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim() || isLoading) return
        sendMessage({ text: input })
        setInput('')
    }

    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    return (
        <div className="flex flex-col h-screen bg-black">
            <header className="p-6 pb-4 border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-10 flex items-center justify-between">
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
                <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center">
                    <Activity className="w-5 h-5 text-gray-500" />
                </div>
            </header>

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
                        onChange={handleInputChange}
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
        </div>
    )
}
