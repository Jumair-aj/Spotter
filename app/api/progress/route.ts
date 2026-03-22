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
            total_workouts: 0,
            total_volume: 0,
            total_sets: 0,
            avg_duration: 0,
            longest_streak: 0
        })
    }

    return NextResponse.json(stats.progress_data)
}
