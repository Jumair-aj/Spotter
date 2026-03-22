'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { LogOut } from 'lucide-react'

export function SignOutButton() {
    const [loading, setLoading] = useState(false)

    async function handleSignOut() {
        setLoading(true)
        const supabase = createClient()
        await supabase.auth.signOut()
        window.location.href = '/login'
    }

    return (
        <button
            type="button"
            onClick={handleSignOut}
            disabled={loading}
            className="w-full h-14 rounded-2xl bg-white/5 border border-white/5 text-red-500 font-black uppercase italic flex items-center justify-center gap-2 hover:bg-red-500/10 transition-all active:scale-95 disabled:opacity-50"
        >
            <LogOut className="w-5 h-5" />
            {loading ? 'Signing out…' : 'Sign Out'}
        </button>
    )
}
