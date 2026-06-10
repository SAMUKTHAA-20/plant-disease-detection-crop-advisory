import { NextRequest } from "next/server"
import { getChatHistory, saveChatMessage, type ChatMessage } from "@/lib/mongodb"

type ChatRequest = {
  sessionId?: string
  message: string
}

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get("sessionId") || "default"

  try {
    const history = await getChatHistory(sessionId, 50)
    return new Response(JSON.stringify({ history }), {
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to load chat history" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    )
  }
}

function buildMessagesFromHistory(history: ChatMessage[]) {
  const systemPrompt = {
    role: "system" as const,
    content:
      "You are PlantCare AI, a helpful assistant for plant disease detection, crop advisory, soil health, and general farming guidance. Answer clearly, safely, and with practical recommendations. If the user is asking about a disease, request symptoms or suggest they use the disease detection tool with a clear photo.",
  }

  const messages = history.map((message) => ({
    role: message.role,
    content: message.content,
  }))

  return [systemPrompt, ...messages]
}

async function callOpenAI(messages: Array<{ role: string; content: string }>): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null

  try {
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages,
        temperature: 0.35,
        max_tokens: 450,
      }),
    })

    if (!resp.ok) return null
    const data = await resp.json()
    const text = data?.choices?.[0]?.message?.content
    if (typeof text === "string" && text.trim().length > 0) {
      return text
    }
    return null
  } catch {
    return null
  }
}

async function callGroq(messages: Array<{ role: string; content: string }>): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return null

  try {
    const resp = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages,
        temperature: 0.35,
      }),
    })
    if (!resp.ok) return null
    const data = await resp.json()
    const text = data?.choices?.[0]?.message?.content
    if (typeof text === "string" && text.trim().length > 0) {
      return text
    }
    return null
  } catch {
    return null
  }
}

function fallbackResponse(userText: string): string {
  const input = userText.toLowerCase()
  if (input.includes("disease") || input.includes("sick") || input.includes("problem")) {
    return "I can help identify plant diseases. Describe visible symptoms (spots, wilting, discoloration). For best results, try the Disease Detection tool with a clear photo."
  }
  if (input.includes("soil") || input.includes("fertilizer") || input.includes("nutrient")) {
    return "Most crops prefer pH 6.0–7.0, add compost for structure, test soil to tailor fertilization."
  }
  if (input.includes("water") || input.includes("irrigation") || input.includes("drought")) {
    return "Water deeply and less often, mornings are best. Check 5–8 cm soil moisture before watering."
  }
  if (input.includes("pest") || input.includes("insect") || input.includes("bug")) {
    return "Monitor regularly, practice IPM, encourage beneficial insects, consider neem oil where appropriate."
  }
  if (input.includes("weather") || input.includes("rain") || input.includes("temperature")) {
    return "Track local forecasts, protect against extremes, ensure drainage, and adjust irrigation with rainfall."
  }
  return "Ask me about plant diseases, soil health, watering, pests, weather, and crop-specific tips."
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequest
    const sessionId = body.sessionId || "default"
    const message = (body.message || "").toString().slice(0, 4000)
    if (!message.trim()) {
      return new Response(JSON.stringify({ error: "Empty message" }), { status: 400 })
    }

    const userMsg: ChatMessage = { role: "user", content: message, timestamp: new Date() }
    await saveChatMessage(sessionId, userMsg)

    const recentHistory = await getChatHistory(sessionId, 12)
    const messages = buildMessagesFromHistory(recentHistory)

    let answer = await callOpenAI(messages)
    if (!answer) {
      answer = await callGroq(messages)
    }
    if (!answer) {
      answer = fallbackResponse(message)
    }

    const assistantMsg: ChatMessage = {
      role: "assistant",
      content: answer,
      timestamp: new Date(),
    }
    await saveChatMessage(sessionId, assistantMsg)

    const history = await getChatHistory(sessionId, 50)

    return new Response(
      JSON.stringify({ reply: answer, history }),
      { headers: { "Content-Type": "application/json" } }
    )
  } catch (e) {
    return new Response(JSON.stringify({ error: "Unexpected error" }), { status: 500 })
  }
}



