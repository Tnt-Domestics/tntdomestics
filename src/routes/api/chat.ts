import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/chat")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => handle(request, false),
      POST: async ({ request }) => handle(request, true),
    },
  },
});

async function handle(request: Request, write: boolean) {
  try {
    const { authenticatedChat, loadChat, replyToChat } =
      await import("@/lib/chat.server");
    const auth = await authenticatedChat(request);
    if (!auth)
      return Response.json(
        { error: "Sign in to use your private saved chat." },
        { status: 401, headers: { "Cache-Control": "no-store" } },
      );
    return write
      ? await replyToChat(request, auth)
      : Response.json(
          { messages: await loadChat(auth) },
          { headers: { "Cache-Control": "private, no-store" } },
        );
  } catch {
    return Response.json(
      { error: "Chat is unavailable right now. Please call 830-500-5791." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
