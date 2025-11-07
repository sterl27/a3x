"use client";
import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import CommandPalette from "@/components/CommandPalette";
import { Send, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function ChatPage() {
  const [model, setModel] = useState("claude-3-5-sonnet-20241022");
  const [input, setInput] = useState("");
  
  import { useMemo } from "react";

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: { model },
      }),
    [model]
  );

  const { messages, sendMessage, status } = useChat({
    transport,
  });

  // Helper to format model name for display
  function formatModelName(name: string) {
    return name.split('-')[0].toUpperCase();
  }

  return (
    <div className="min-h-screen bg-background text-gray-100 flex flex-col items-center">
      <CommandPalette onSelect={(m) => setModel(m)} />

      {/* Header */}
      <div className="w-full max-w-4xl pt-8 pb-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles className="text-primary" size={28} />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Musaix Multi-Model Chat
            </h1>
          </div>
          <div className="text-sm text-gray-400 bg-surface/60 px-3 py-1 rounded-lg border border-gray-800">
            {formatModelName(model)}
          </div>
        </div>
      </div>

      {/* Chat Container */}
      <div className="w-full max-w-4xl flex-grow flex flex-col px-6 pb-6">
        <div className="bg-surface/50 border border-gray-800 rounded-xl flex flex-col flex-grow backdrop-blur-sm">
          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500">
                <div className="text-center">
                  <Sparkles className="mx-auto mb-4 text-primary/50" size={48} />
                  <p className="text-lg">Start a conversation with any AI model</p>
                  <p className="text-sm mt-2">Press ⌘K to switch models</p>
                </div>
              </div>
            ) : (
              messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-2xl ${
                      m.role === "user"
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-surface border border-gray-700 text-gray-200"
                    <div className="whitespace-pre-wrap">
                      {m.parts
                        ?.filter((part) => part.type === 'text')
                        .map((part) => part.text)
                        .join('')}
                    </div>
                    <div className="whitespace-pre-wrap">
                      {m.parts?.map((part) => 
                        part.type === 'text' ? part.text : null
                      ).join('')}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
            {status === 'streaming' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-surface border border-gray-700 p-4 rounded-2xl">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (input.trim()) {
                sendMessage({ text: input, model });
                setInput("");
              }
            }}
            className="flex gap-3 p-4 border-t border-gray-800 bg-surface/70 backdrop-blur-sm"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={status === 'streaming' || !input.trim()}
              disabled={status === 'streaming'}
            />
            <button
              type="submit"
              disabled={status === 'streaming' || !input.trim()}
              className="px-6 py-3 bg-primary/20 hover:bg-primary/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition border border-primary/30"
            >
              <Send className="w-5 h-5 text-primary" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
