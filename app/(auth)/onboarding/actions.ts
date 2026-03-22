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
    const goal = formData.get('goal') as string
    const experienceLevel = formData.get('experienceLevel') as string
    const weeklyFrequency = parseInt(formData.get('weeklyFrequency') as string) || 3
    const sessionDuration = parseInt(formData.get('sessionDuration') as string) || 60
    const equipmentAccess = formData.get('equipmentAccess') as string
    const gymTime = (formData.get('gymTime') as string) || null
    const limitations = formData.getAll('limitations') as string[]

    const { error } = await supabase
        .from('user_profiles')
        .upsert({
            id: user.id,
            full_name: fullName,
            goal,
            experience_level: experienceLevel,
            weekly_frequency: weeklyFrequency,
            session_duration: sessionDuration,
            equipment_access: equipmentAccess,
            gym_time: gymTime,
            gym_routine: `${weeklyFrequency} times a week`,
            limitations,
            onboarding_completed: true,
        })

    if (error) {
        console.error('Onboarding update error:', error)
        return redirect(`/onboarding?message=${encodeURIComponent(error.message)}`)
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}
