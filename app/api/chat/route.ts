import { streamText, convertToModelMessages, UIMessage } from 'ai';
import { anthropic } from '@ai-sdk/anthropic';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { messages, model }: { messages: UIMessage[]; model: string } = await req.json();

    // Model routing
    let selectedModel: any;
    if (model.startsWith('claude')) {
      selectedModel = anthropic(model);
    } else if (model.startsWith('gpt')) {
      selectedModel = openai(model);
    } else if (model.startsWith('gemini')) {
      selectedModel = google(model);
    } else {
      return new Response('Unsupported model', { status: 400 });
    }

    const result = streamText({
      model: selectedModel,
      messages: convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error: any) {
    console.error('Chat API error:', error);
    return new Response(error.message || 'Internal error', { status: 500 });
  }
}
