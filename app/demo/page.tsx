"use client"

import { useState } from "react"
import { Orb, AgentState } from "@/components/ui/orb"
import { Message, MessageContent } from "@/components/ui/message"
import { Response } from "@/components/ui/response"
import { ShimmeringText } from "@/components/ui/shimmering-text"
import { Waveform } from "@/components/ui/waveform"
import { VoiceButton } from "@/components/ui/voice-button"

export default function DemoPage() {
  const [agentState, setAgentState] = useState<AgentState>(null)
  const [voiceState, setVoiceState] = useState<"idle" | "recording" | "processing">("idle")

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted p-8">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            <ShimmeringText text="ElevenLabs UI Components" />
          </h1>
          <p className="text-muted-foreground text-lg">
            11 powerful components for voice and audio experiences
          </p>
        </div>

        {/* Orb Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Interactive Orb</h2>
          <div className="bg-card rounded-lg border p-8">
            <div className="flex flex-col items-center gap-6">
              <div className="relative h-48 w-48 rounded-full bg-muted p-2 shadow-lg">
                <div className="h-full w-full overflow-hidden rounded-full">
                  <Orb agentState={agentState} />
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setAgentState(null)}
                  className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  Idle
                </button>
                <button
                  onClick={() => setAgentState("listening")}
                  className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  Listening
                </button>
                <button
                  onClick={() => setAgentState("thinking")}
                  className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  Thinking
                </button>
                <button
                  onClick={() => setAgentState("talking")}
                  className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  Talking
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Message Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Messages</h2>
          <div className="bg-card rounded-lg border p-6 space-y-4">
            <Message from="user">
              <MessageContent>
                <Response>Hey! How do the ElevenLabs UI components work?</Response>
              </MessageContent>
            </Message>

            <Message from="assistant">
              <MessageContent>
                <Response>
                  The ElevenLabs UI components are designed for building modern voice and audio 
                  applications. They include features like:
                  
                  - **3D animated orbs** for agent state visualization
                  - **Waveform visualizations** for audio feedback
                  - **Conversation interfaces** with voice and text
                  - **Audio players** with playlist support
                  
                  All components are built with React, TypeScript, and Tailwind CSS!
                </Response>
              </MessageContent>
              <div className="size-8 overflow-hidden rounded-full ring-1 ring-border">
                <Orb className="h-full w-full" agentState="talking" />
              </div>
            </Message>
          </div>
        </section>

        {/* Waveform Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Waveform Visualization</h2>
          <div className="bg-card rounded-lg border p-8">
            <div className="flex justify-center">
              <Waveform 
                className="h-32 w-full"
              />
            </div>
          </div>
        </section>

        {/* Voice Button Demo */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Voice Button</h2>
          <div className="bg-card rounded-lg border p-8">
            <div className="flex flex-col items-center gap-4">
              <VoiceButton
                state={voiceState}
                onPress={() => {
                  if (voiceState === "idle") {
                    setVoiceState("recording")
                    setTimeout(() => setVoiceState("processing"), 2000)
                    setTimeout(() => setVoiceState("idle"), 4000)
                  }
                }}
              />
              <p className="text-sm text-muted-foreground">
                State: <span className="font-mono">{voiceState}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center text-muted-foreground text-sm pt-8 border-t">
          <p>Built with ElevenLabs UI • Ready for production</p>
        </div>
      </div>
    </div>
  )
}
