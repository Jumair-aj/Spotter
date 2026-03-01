'use client'

import { useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { toast } from 'sonner'

export function AuthFeedback() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const message = searchParams.get('message')

    useEffect(() => {
        if (message) {
            // Show toast based on message content
            if (message.toLowerCase().includes('error') || message.toLowerCase().includes('fail') || message.toLowerCase().includes('match')) {
                toast.error(message, {
                    style: {
                        background: '#000000',
                        color: '#EF4444',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        borderRadius: '1.25rem',
                    },
                })
            } else {
                toast.success(message, {
                    style: {
                        background: '#000000',
                        color: '#D4FF00',
                        border: '1px solid rgba(212, 255, 0, 0.2)',
                        borderRadius: '1.25rem',
                    },
                })
            }

            // Clean up the URL message parameter
            const params = new URLSearchParams(searchParams.toString())
            params.delete('message')
            const newPathname = window.location.pathname
            const newSearch = params.toString() ? `?${params.toString()}` : ''
            router.replace(`${newPathname}${newSearch}`, { scroll: false })
        }
    }, [message, searchParams, router])

    return null
}
