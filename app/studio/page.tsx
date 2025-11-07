"use client"

import { useState } from "react"
import { Mic, Play, Volume2, Settings, Sparkles } from "lucide-react"
import { Orb, AgentState } from "@/components/ui/orb"
import { Waveform } from "@/components/ui/waveform"
import { VoiceButton } from "@/components/ui/voice-button"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ShimmeringText } from "@/components/ui/shimmering-text"
import { Message, MessageContent } from "@/components/ui/message"
import { Response } from "@/components/ui/response"
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ui/conversation"

export default function StudioPage() {
  const [agentState, setAgentState] = useState<AgentState>(null)
  const [voiceState, setVoiceState] = useState<"idle" | "recording" | "processing">("idle")
  const [activeTab, setActiveTab] = useState<"record" | "chat" | "library">("record")

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 blur-xl opacity-50" />
                <Sparkles className="relative h-8 w-8 text-purple-400" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                AI Sound Studio
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                <Settings className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Navigation */}
          <aside className="lg:col-span-2">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm">
              <div className="p-4 space-y-2">
                <TabButton
                  active={activeTab === "record"}
                  onClick={() => setActiveTab("record")}
                  icon={<Mic className="h-4 w-4" />}
                  label="Record"
                />
                <TabButton
                  active={activeTab === "chat"}
                  onClick={() => setActiveTab("chat")}
                  icon={<Sparkles className="h-4 w-4" />}
                  label="AI Chat"
                />
                <TabButton
                  active={activeTab === "library"}
                  onClick={() => setActiveTab("library")}
                  icon={<Volume2 className="h-4 w-4" />}
                  label="Library"
                />
              </div>
            </Card>
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-7">
            {activeTab === "record" && <RecordingStudio voiceState={voiceState} setVoiceState={setVoiceState} />}
            {activeTab === "chat" && <AIChat />}
            {activeTab === "library" && <AudioLibrary />}
          </main>

          {/* Right Sidebar - AI Agent */}
          <aside className="lg:col-span-3">
            <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-sm font-medium text-zinc-400 mb-4">AI Voice Agent</h3>
                  <div className="relative mx-auto w-48 h-48">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-3xl" />
                    <div className="relative h-full w-full rounded-full bg-zinc-800/50 p-4 backdrop-blur-sm">
                      <Orb agentState={agentState} className="h-full w-full" />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-center gap-2">
                    <AgentButton onClick={() => setAgentState(null)} active={agentState === null}>
                      Idle
                    </AgentButton>
                    <AgentButton onClick={() => setAgentState("listening")} active={agentState === "listening"}>
                      Listen
                    </AgentButton>
                    <AgentButton onClick={() => setAgentState("thinking")} active={agentState === "thinking"}>
                      Think
                    </AgentButton>
                    <AgentButton onClick={() => setAgentState("talking")} active={agentState === "talking"}>
                      Talk
                    </AgentButton>
                  </div>
                </div>
                
                <Separator className="bg-zinc-800" />
                
                <div className="space-y-3">
                  <h4 className="text-xs font-medium text-zinc-500 uppercase">Quick Actions</h4>
                  <Button variant="outline" className="w-full justify-start bg-zinc-800/50 border-zinc-700 hover:bg-zinc-700">
                    <Mic className="mr-2 h-4 w-4" />
                    Start Recording
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-zinc-800/50 border-zinc-700 hover:bg-zinc-700">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate AI Voice
                  </Button>
                </div>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  )
}

// Recording Studio Component
function RecordingStudio({ voiceState, setVoiceState }: any) {
  return (
    <div className="space-y-6">
      {/* Waveform Display */}
      <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              <ShimmeringText text="Live Recording" />
            </h2>
            <span className="text-xs text-zinc-500">00:00 / 00:00</span>
          </div>
          <div className="h-32 bg-zinc-800/30 rounded-lg p-4 backdrop-blur-sm">
            <Waveform className="h-full w-full" />
          </div>
        </div>
      </Card>

      {/* Recording Controls */}
      <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
        <div className="flex flex-col items-center gap-6">
          <VoiceButton
            state={voiceState}
            onPress={() => {
              if (voiceState === "idle") {
                setVoiceState("recording")
                setTimeout(() => setVoiceState("processing"), 3000)
                setTimeout(() => setVoiceState("idle"), 5000)
              }
            }}
            className="h-20 w-20"
          />
          <p className="text-sm text-zinc-400">
            {voiceState === "idle" && "Press to start recording"}
            {voiceState === "recording" && "Recording... Press to stop"}
            {voiceState === "processing" && "Processing audio..."}
          </p>
        </div>
      </Card>

      {/* Audio Effects */}
      <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
        <h3 className="text-sm font-medium mb-4">AI Effects</h3>
        <div className="grid grid-cols-2 gap-3">
          <EffectButton icon="🎤" label="Voice Enhancement" />
          <EffectButton icon="🎵" label="Auto-Tune" />
          <EffectButton icon="🔊" label="Noise Reduction" />
          <EffectButton icon="✨" label="AI Mastering" />
        </div>
      </Card>
    </div>
  )
}

// AI Chat Component
function AIChat() {
  return (
    <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm h-[calc(100vh-12rem)]">
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-zinc-800">
          <h2 className="text-lg font-semibold">
            <ShimmeringText text="AI Assistant" />
          </h2>
        </div>
        <Conversation className="flex-1">
          <ConversationContent className="space-y-4">
            <Message from="assistant">
              <MessageContent>
                <Response>
                  Hello! I'm your AI Sound Studio assistant. I can help you with:
                  
                  - **Voice recording** and editing
                  - **Audio effects** and mastering
                  - **Text-to-speech** generation
                  - **Music composition** assistance
                  
                  What would you like to create today?
                </Response>
              </MessageContent>
              <div className="size-8 overflow-hidden rounded-full ring-1 ring-zinc-700">
                <Orb className="h-full w-full" agentState="talking" />
              </div>
            </Message>
          </ConversationContent>
          <ConversationScrollButton className="bg-zinc-800 hover:bg-zinc-700" />
        </Conversation>
      </div>
    </Card>
  )
}

// Audio Library Component
function AudioLibrary() {
  const tracks = [
    { id: 1, name: "Project Alpha", duration: "3:45", date: "2025-11-07" },
    { id: 2, name: "Voice Recording", duration: "2:30", date: "2025-11-06" },
    { id: 3, name: "AI Generated Beat", duration: "4:15", date: "2025-11-05" },
  ]

  return (
    <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm p-6">
      <h2 className="text-lg font-semibold mb-4">
        <ShimmeringText text="Your Library" />
      </h2>
      <div className="space-y-2">
        {tracks.map((track) => (
          <div
            key={track.id}
            className="flex items-center gap-4 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors cursor-pointer group"
          >
            <Button size="icon" variant="ghost" className="h-10 w-10 opacity-0 group-hover:opacity-100">
              <Play className="h-4 w-4" />
            </Button>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{track.name}</p>
              <p className="text-xs text-zinc-500">{track.date}</p>
            </div>
            <span className="text-sm text-zinc-400">{track.duration}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}

// Helper Components
function TabButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
        active
          ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white border border-purple-500/30"
          : "text-zinc-400 hover:text-white hover:bg-zinc-800/50"
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}

function AgentButton({ onClick, active, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-xs rounded-full transition-all ${
        active
          ? "bg-purple-500/20 text-purple-400 border border-purple-500/50"
          : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-700"
      }`}
    >
      {children}
    </button>
  )
}

function EffectButton({ icon, label }: any) {
  return (
    <button className="flex items-center gap-2 p-3 rounded-lg bg-zinc-800/50 hover:bg-zinc-800 transition-colors border border-zinc-700/50 hover:border-purple-500/30">
      <span className="text-2xl">{icon}</span>
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
