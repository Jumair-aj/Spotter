export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative min-h-screen bg-[var(--color-brand-dark-bg)] overflow-hidden font-sans">
            {/* Background flare - Lime Green */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-full max-h-[600px] bg-[var(--color-brand-primary)] opacity-[0.05] blur-[150px] pointer-events-none rounded-full" />

            <div className="w-full max-w-lg relative z-10">
                {children}
            </div>
        </div>
    )
}
