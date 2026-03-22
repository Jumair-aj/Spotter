import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data: stats, error } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', user.id)
        .single()

    if (error && error.code !== 'PGRST116') {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Fallback if no stats yet
    if (!stats) {
        return NextResponse.json({
            recovery: 100,
            momentum: 'steady',
            workouts_this_week: 0,
            target_per_week: 3,
            streak_current: 0
        })
    }

    return NextResponse.json(stats.dashboard_data)
}
