import { z } from "zod";
import type { UIMessage } from "ai";

export const chatInput = z
  .object({
    requestId: z.string().uuid(),
    text: z.string().trim().min(1).max(2000),
  })
  .strict();

const CHAT_PAGES = [
  "/",
  "/about/",
  "/aviation/",
  "/commercial/",
  "/commercial-cleaning-san-antonio/",
  "/contact/",
  "/faq/",
  "/government-cleaning/",
  "/move-in-move-out/",
  "/post-construction/",
  "/residential/",
  "/service-areas/",
  "/service-areas/austin/",
  "/service-areas/california/",
  "/service-areas/hawaii/",
  "/service-areas/san-antonio/",
  "/supply-distribution/",
] as const;

export function safeChatLink(href: string | undefined) {
  if (href === "tel:830-500-5791") return { kind: "phone" as const };
  if (href === "mailto:management@tntdomestics.com")
    return { kind: "email" as const };
  if (
    !href ||
    (!href.startsWith("/") && !href.startsWith("https://tntdomestics.com/"))
  )
    return null;
  try {
    const url = new URL(href, "https://tntdomestics.com");
    if (url.origin !== "https://tntdomestics.com") return null;
    const path = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
    if (path === "/book/")
      return {
        kind: "booking" as const,
        service: url.searchParams.get("service") ?? "",
      };
    const page = CHAT_PAGES.find((candidate) => candidate === path);
    return page ? { kind: "page" as const, page } : null;
  } catch {
    return null;
  }
}

export function toChatMessages(
  rows: { id: string; role: string; content: string }[],
): UIMessage[] {
  return rows
    .filter((row) => row.role === "user" || row.role === "assistant")
    .map((row) => ({
      id: row.id,
      role: row.role === "user" ? "user" : "assistant",
      parts: [{ type: "text", text: row.content }],
    }));
}

export const chatEvent = z.discriminatedUnion("type", [
  z.object({ type: z.literal("delta"), text: z.string() }),
  z.object({ type: z.literal("done"), id: z.string() }),
  z.object({
    type: z.literal("error"),
    message: z.string(),
    discard: z.boolean(),
  }),
]);
