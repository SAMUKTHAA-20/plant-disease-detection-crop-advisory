"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Bot, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"

interface HistoryItem {
  _id?: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: string
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const resp = await fetch("/api/chat?sessionId=default")
        if (!resp.ok) {
          throw new Error("Unable to fetch history")
        }
        const data = await resp.json()
        setHistory(
          Array.isArray(data.history) ? data.history.filter((item) => item.role !== "system") : []
        )
      } catch (err) {
        console.error(err)
        setError("Could not load chat history. Please make sure the server and MongoDB connection are running.")
      } finally {
        setLoading(false)
      }
    }

    fetchHistory()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Chat History</span>
            </div>
          </div>
          <Button asChild>
            <Link href="/chatbot">Open Chat</Link>
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Saved Chat History</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This page shows your saved AI assistant conversations for the default session.
            </p>
          </CardContent>
        </Card>

        {loading ? (
          <div className="text-center text-muted-foreground">Loading chat history...</div>
        ) : error ? (
          <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        ) : history.length === 0 ? (
          <div className="rounded-lg border border-border/50 bg-card/50 p-8 text-center text-muted-foreground">
            No chat history found yet. Start a conversation in the AI Assistant.
          </div>
        ) : (
          <ScrollArea className="h-[calc(100vh-220px)] rounded-xl border border-border/50 bg-card/50 p-4">
            <div className="space-y-4">
              {history.map((item, index) => (
                <div
                  key={item._id || `${item.role}-${index}`}
                  className={`rounded-2xl p-4 shadow-sm ${
                    item.role === "assistant" ? "bg-card" : "bg-primary/10"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2 text-sm font-medium">
                    {item.role === "assistant" ? (
                      <span className="inline-flex items-center gap-1 text-primary">
                        <Bot className="h-4 w-4" /> AI Assistant
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-secondary">
                        <User className="h-4 w-4" /> You
                      </span>
                    )}
                    <span className="text-muted-foreground">• {new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        )}
      </div>
    </div>
  )
}
