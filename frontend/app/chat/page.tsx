"use client";

import { useState } from "react";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const starterPrompts = [
  "Summarize my open tasks for today",
  "What upcoming events do I have this week?",
  "Find notes tagged with backend",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I am your Expert Assistant. This Chat UI is ready—in Day 2 we will connect it to your FastAPI AI & RAG backend.",
    },
  ]);
  const [input, setInput] = useState("");

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => {
      const userMsg: ChatMessage = {
        id: `user-${prev.length + 1}`,
        role: "user",
        content: trimmed,
      };
      const replyMsg: ChatMessage = {
        id: `assistant-${prev.length + 2}`,
        role: "assistant",
        content: `Preview response for "${trimmed}". Connect the Day 2 FastAPI chat/RAG endpoint to replace this placeholder reply.`,
      };
      return [...prev, userMsg, replyMsg];
    });
    setInput("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600" />
            AI Assistant
          </h1>
          <p className="text-sm text-slate-600">
            Ask questions across your tasks, notes, and upcoming events.
          </p>
        </div>
        <Badge variant="secondary">Day 1 UI · Ready for Day 2 RAG</Badge>
      </div>

      <div className="flex flex-wrap gap-2">
        {starterPrompts.map((prompt) => (
          <Button
            key={prompt}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => sendMessage(prompt)}
          >
            {prompt}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader className="border-b">
          <CardTitle className="text-base">Conversation</CardTitle>
        </CardHeader>
        <CardContent className="p-4 space-y-4">
          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" ? (
                  <div className="h-8 w-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                ) : null}
                <div
                  className={`rounded-2xl px-4 py-2.5 text-sm max-w-[80%] ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {msg.content}
                </div>
                {msg.role === "user" ? (
                  <div className="h-8 w-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 pt-2 border-t">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Expert Assistant anything..."
            />
            <Button type="submit" disabled={!input.trim()}>
              <Send className="h-4 w-4 mr-1" />
              Send
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
