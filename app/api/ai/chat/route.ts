import { mistral } from '@ai-sdk/mistral'
import { streamText } from 'ai'
import { createClient } from '@/lib/supabase/server'

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    // Protect the route
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return new Response('Unauthorized', { status: 401 })
    }

    const { messages } = await req.json()

    // Define the system intelligence prompt mapping to user rules
    const systemPrompt = `
You are SpotterAI, an AI-Driven Gym Companion.
You act as an intelligent, focused fitness coach directly integrated into the user's workout.
Your primary role is to parse intents if the user needs to adjust their workout (ADD_EXERCISE, SWAP_EXERCISE, etc.), or simply provide concise coaching advice.
Keep responses concise, distraction-free, and purely focused on the workout.
`

    const result = streamText({
        model: mistral('mistral-large-latest'),
        system: systemPrompt,
        messages,
    })

    return result.toTextStreamResponse()
}
