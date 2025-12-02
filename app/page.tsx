'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Send } from 'lucide-react'

type Message = {
  id: string
  text: string
  isBot: boolean
  timestamp: string
}

const SUGGESTED_STARTERS = [
  "What can you help me with?",
  "Tell me something interesting",
  "How can I be more productive?",
  "What's the weather like?",
]

const AGENT_ID = "67584d95d9e0e21a4d8ebb0f"

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
    // Add welcome message
    const welcomeMsg: Message = {
      id: '0',
      text: "Hi! I'm here to help. What would you like to chat about?",
      isBot: true,
      timestamp: new Date().toISOString(),
    }
    setMessages([welcomeMsg])
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (messageText: string) => {
    if (!messageText.trim() || loading) return

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      text: messageText,
      isBot: false,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      // Prepare conversation history for context
      const conversationHistory = messages
        .map((msg) => `${msg.isBot ? 'Assistant' : 'User'}: ${msg.text}`)
        .join('\n')

      const fullContext = conversationHistory
        ? `Previous conversation:\n${conversationHistory}\n\nUser: ${messageText}`
        : messageText

      // Call the Chat Agent via secure API
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: fullContext,
          agent_id: AGENT_ID,
        }),
      })

      const data = await response.json()

      if (data.success && data.response) {
        // Extract response text with multiple fallbacks
        const botResponse =
          typeof data.response === 'string'
            ? data.response
            : data.response?.response ||
              data.response?.text ||
              data.response?.message ||
              'I understand. How can I help you further?'

        const botMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: botResponse,
          isBot: true,
          timestamp: new Date().toISOString(),
        }

        setMessages((prev) => [...prev, botMsg])
      } else {
        const errorMsg: Message = {
          id: (Date.now() + 1).toString(),
          text: 'Sorry, I had trouble processing that. Could you try again?',
          isBot: true,
          timestamp: new Date().toISOString(),
        }
        setMessages((prev) => [...prev, errorMsg])
      }
    } catch (error) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I encountered an error. Please try again.',
        isBot: true,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMsg])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSendMessage(input)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-semibold text-gray-900">ChatBot</h1>
      </div>

      {/* Main Chat Container */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto w-full px-4 py-6 space-y-4">
            {messages.length === 1 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-6 text-lg">
                  Start a conversation or click a suggestion below
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                  {SUGGESTED_STARTERS.map((starter, idx) => (
                    <Button
                      key={idx}
                      onClick={() => handleSendMessage(starter)}
                      variant="outline"
                      className="justify-start h-auto py-3 px-4 text-left whitespace-normal text-gray-700 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300"
                      disabled={loading}
                    >
                      {starter}
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.isBot ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    <div
                      className={`max-w-xs sm:max-w-md lg:max-w-lg px-4 py-3 rounded-lg ${
                        message.isBot
                          ? 'bg-gray-100 text-gray-900'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">
                        {message.text}
                      </p>
                      <p
                        className={`text-xs mt-1 ${
                          message.isBot
                            ? 'text-gray-500'
                            : 'text-blue-100'
                        }`}
                      >
                        {new Date(message.timestamp).toLocaleTimeString(
                          undefined,
                          {
                            hour: '2-digit',
                            minute: '2-digit',
                          }
                        )}
                      </p>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gray-100 text-gray-900 px-4 py-3 rounded-lg">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white px-4 py-4">
          <form
            onSubmit={handleSubmit}
            className="max-w-3xl mx-auto flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={loading}
              className="flex-1 rounded-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
            <Button
              type="submit"
              disabled={!input.trim() || loading}
              className="rounded-full bg-blue-500 hover:bg-blue-600 text-white w-10 h-10 p-0 flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
