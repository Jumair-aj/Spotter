'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function updateProfile(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) redirect('/login')

    const fullName = formData.get('fullName') as string
    const location = formData.get('location') as string
    const gymRoutine = formData.get('gymRoutine') as string
    const gymTime = formData.get('gymTime') as string
    const experienceLevel = formData.get('experienceLevel') as string
    const goal = formData.get('goal') as string

    const { error } = await supabase
        .from('user_profiles')
        .update({
            full_name: fullName,
            location,
            gym_routine: gymRoutine,
            gym_time: gymTime,
            experience_level: experienceLevel,
            goal,
        })
        .eq('id', user.id)

    if (error) {
        return redirect(`/settings?message=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/settings')
    revalidatePath('/dashboard')
    redirect('/settings?message=Profile+updated')
}
