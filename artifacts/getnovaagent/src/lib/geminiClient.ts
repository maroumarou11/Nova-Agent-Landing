import { GoogleGenerativeAI } from "@google/generative-ai";

export type StreamChunkCallback = (chunk: string) => void;
export type StreamDoneCallback = () => void;
export type StreamErrorCallback = (error: Error) => void;

export interface ChatMessage {
  role: "user" | "model";
  parts: [{ text: string }];
}

export async function streamGeminiResponse(
  apiKey: string,
  modelId: string,        // e.g. "gemini-2.0-flash" or "gemini-1.5-pro"
  history: ChatMessage[], // all previous messages
  userMessage: string,
  onChunk: StreamChunkCallback,
  onDone: StreamDoneCallback,
  onError: StreamErrorCallback
): Promise<void> {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelId });
    const chat = model.startChat({ history });
    const result = await chat.sendMessageStream(userMessage);
    for await (const chunk of result.stream) {
      const text = chunk.text();
      if (text) onChunk(text);
    }
    onDone();
  } catch (err) {
    onError(err instanceof Error ? err : new Error(String(err)));
  }
}

// Map our internal model IDs to Gemini model names
export function resolveGeminiModelId(agentModel: string): string {
  // Only gemini is directly supported — default to flash for others
  return "gemini-2.0-flash";
}
