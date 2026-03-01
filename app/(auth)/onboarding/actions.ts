'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function completeOnboarding(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const fullName = formData.get('fullName') as string
    const location = formData.get('location') as string
    const gymRoutine = formData.get('gymRoutine') as string
    const gymTime = formData.get('gymTime') as string
    const experienceLevel = formData.get('experienceLevel') as string

    const { error } = await supabase
        .from('user_profiles')
        .upsert({
            id: user.id,
            full_name: fullName,
            location: location,
            gym_routine: gymRoutine,
            gym_time: gymTime,
            experience_level: experienceLevel,
            onboarding_completed: true,
        })

    if (error) {
        console.error('Onboarding update error:', error)
        return redirect(`/onboarding?message=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}
