import { describe, expect, it } from "vitest";
import { chatInput, safeChatLink, toChatMessages } from "@/lib/chat";

describe("private chatbot input", () => {
  const requestId = "bb2723b8-581e-4ddd-b827-c0b60976fd74";
  it("accepts a service question", () =>
    expect(
      chatInput.parse({
        requestId,
        text: " Do you offer post-construction cleaning? ",
      }).text,
    ).toBe("Do you offer post-construction cleaning?"));
  it("rejects blank messages", () =>
    expect(chatInput.safeParse({ requestId, text: "   " }).success).toBe(
      false,
    ));
  it("keeps booking links on the existing form", () =>
    expect(safeChatLink("/book/?service=commercial")).toEqual({
      kind: "booking",
      service: "commercial",
    }));
  it("allows the company phone action", () =>
    expect(safeChatLink("tel:830-500-5791")).toEqual({ kind: "phone" }));
  it.each([
    "https://example.com/book/",
    "//example.com/book/",
    "javascript:alert(1)",
    "/made-up/",
  ])("blocks unsafe or missing destination %s", (href) =>
    expect(safeChatLink(href)).toBeNull(),
  );
  it("rejects messages longer than 2000 characters", () =>
    expect(
      chatInput.safeParse({ requestId, text: "x".repeat(2001) }).success,
    ).toBe(false));
  it("does not accept caller supplied history or owner IDs", () =>
    expect(
      chatInput.safeParse({
        requestId,
        text: "Hi",
        userId: "other",
        messages: [],
      }).success,
    ).toBe(false));
  it("restores all saved turns in order as message parts", () =>
    expect(
      toChatMessages([
        { id: "a", role: "user", content: "Commercial cleaning?" },
        { id: "b", role: "assistant", content: "We offer office cleaning." },
        { id: "c", role: "user", content: "In Austin?" },
      ]),
    ).toEqual([
      {
        id: "a",
        role: "user",
        parts: [{ type: "text", text: "Commercial cleaning?" }],
      },
      {
        id: "b",
        role: "assistant",
        parts: [{ type: "text", text: "We offer office cleaning." }],
      },
      { id: "c", role: "user", parts: [{ type: "text", text: "In Austin?" }] },
    ]));
});
