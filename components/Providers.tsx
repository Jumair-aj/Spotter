'use client'

import { Toaster } from 'sonner'
import { AuthFeedback } from './AuthFeedback'
import { Suspense } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Toaster position="top-center" />
            <Suspense fallback={null}>
                <AuthFeedback />
            </Suspense>
            {children}
        </>
    )
}
