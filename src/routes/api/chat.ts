import { createFileRoute } from "@tanstack/react-router";
import type { UIMessage } from "ai";

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: { messages?: unknown };
        try { body = await request.json(); } catch { return new Response("Bad request", { status: 400 }); }
        const messages = Array.isArray(body.messages) ? (body.messages as UIMessage[]) : null;
        if (!messages || messages.length === 0 || messages.length > 40) return new Response("Bad request", { status: 400 });
        const size = JSON.stringify(messages).length;
        if (size > 40_000) return new Response("Conversation too long", { status: 413 });
        const { streamAssistant } = await import("@/lib/ai/assistant.server");
        try {
          const { start } = streamAssistant(messages, request.signal);
          const result = await start();
          return result.toUIMessageStreamResponse({ originalMessages: messages, sendReasoning: false });
        } catch (e) {
          console.error("assistant error", e);
          return new Response("Assistant unavailable", { status: 503 });
        }
      },
    },
  },
});
