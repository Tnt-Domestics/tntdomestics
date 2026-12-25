import { z } from "zod";
import type { UIMessage } from "ai";

export const chatInput = z.object({
  requestId: z.string().uuid(),
  text: z.string().trim().min(1).max(2000),
}).strict();

export function toChatMessages(rows: { id: string; role: string; content: string }[]): UIMessage[] {
  return rows.filter(row => row.role === "user" || row.role === "assistant").map(row => ({
    id: row.id,
    role: row.role === "user" ? "user" : "assistant",
    parts: [{ type: "text", text: row.content }],
  }));
}

export const chatEvent = z.discriminatedUnion("type", [
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("done"), id: z.string() }),
  z.object({ type: z.literal("error"), message: z.string(), discard: z.boolean() }),
]);