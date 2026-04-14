
"use client"

import { useState, useRef, useEffect } from "react"
import { aiMentorChat, AIMentorChatInput } from "@/ai/flows/ai-mentor-chat-flow"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Sparkles, User, BrainCircuit, RefreshCw } from "lucide-react"

type Message = {
  role: 'user' | 'model'
  content: string
}

export default function AIMentorPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm your CogniSkill AI Mentor. I can help explain concepts, debug code, or suggest what to learn next. What's on your mind today?" }
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isLoading])

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await aiMentorChat({
        message: input,
        conversationHistory: messages
      })
      
      setMessages(prev => [...prev, { role: 'model', content: response.response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', content: "Sorry, I encountered an error. Please try again." }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          AI Mentor <BrainCircuit className="text-primary w-8 h-8" />
        </h1>
        <p className="text-muted-foreground">Your 24/7 personalized tutor for skill development and technical guidance.</p>
      </div>

      <Card className="flex-1 border-none shadow-xl flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm">
        <CardHeader className="border-b bg-primary/5 py-4">
          <CardTitle className="text-sm font-medium flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" /> Active Session
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 p-0 overflow-hidden relative">
          <ScrollArea className="h-[500px] p-6" ref={scrollRef}>
            <div className="space-y-6">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <Avatar className="w-8 h-8 shrink-0">
                    {m.role === 'model' ? (
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        <Sparkles className="w-4 h-4" />
                      </AvatarFallback>
                    ) : (
                      <AvatarFallback className="bg-accent text-accent-foreground">
                        <User className="w-4 h-4" />
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className={`flex flex-col gap-1 max-w-[80%] ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      m.role === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-tr-none' 
                        : 'bg-muted rounded-tl-none'
                    }`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <Avatar className="w-8 h-8 animate-pulse">
                    <AvatarFallback className="bg-primary/20"><RefreshCw className="w-4 h-4 animate-spin" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-muted p-4 rounded-2xl rounded-tl-none animate-pulse">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce" />
                      <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 bg-muted-foreground/30 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t bg-card">
          <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
            <Input 
              placeholder="Ask anything about coding, your roadmap, or technical doubts..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-muted/50 border-none focus-visible:ring-primary"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          "Explain React hooks clearly",
          "Suggest a project for MERN stack",
          "Debug this function: [paste code]"
        ].map((suggestion, i) => (
          <Button 
            key={i} 
            variant="outline" 
            className="text-xs h-auto py-2 px-3 text-left justify-start font-normal text-muted-foreground hover:text-foreground"
            onClick={() => setInput(suggestion)}
          >
            "{suggestion}"
          </Button>
        ))}
      </div>
    </div>
  )
}
