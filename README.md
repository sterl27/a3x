# Musaix Multi-Model Chat

A sleek, dark-themed chat interface supporting multiple AI models:
- Claude 3.5 Sonnet (Anthropic)
- GPT-4o / GPT-4 Turbo (OpenAI)
- Gemini 1.5 Pro (Google)

## Features

- **Dark Glass UI** with cyberpunk aesthetics
- **Command Palette** (⌘K / Ctrl+K) for quick model switching
- **Real-time streaming** responses
- **Framer Motion** animations
- Built with Next.js 15 + Vercel AI SDK

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your API keys to `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...
GOOGLE_GENERATIVE_AI_API_KEY=...
```

3. Run locally:
```bash
npm run dev
```

4. Deploy to Vercel:
```bash
vercel --prod
```

## Usage

- Type messages in the input field
- Press **⌘K** (Mac) or **Ctrl+K** (Windows/Linux) to open model selector
- Switch between models mid-conversation
- Responses stream in real-time

## Tech Stack

- Next.js 15 (App Router)
- Vercel AI SDK v3
- Tailwind CSS
- Framer Motion
- TypeScript

---

Built with ⚡ by Alic3X
