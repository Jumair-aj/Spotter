import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ClientNav } from './ClientNav'

export default async function AppLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Check onboarding status
    const { data: profile } = await supabase
        .from('user_profiles')
        .select('onboarding_completed')
        .eq('id', user.id)
        .single()

    if (!profile?.onboarding_completed) {
        redirect('/onboarding')
    }

    return (
        <div className="flex flex-col h-screen max-w-md relative overflow-hidden bg-[var(--color-brand-dark-bg)] font-sans selection:bg-[var(--color-brand-primary)]/30">
            <main className="flex-1 overflow-y-auto scrollbar-hidden pb-32">
                {children}
            </main>

            <ClientNav />
        </div>
    )
}
