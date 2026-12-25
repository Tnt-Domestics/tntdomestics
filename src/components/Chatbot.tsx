import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import type { UIMessage } from "ai";
import type { Components } from "streamdown";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { MessageCircle, Phone } from "lucide-react";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { chatEvent, safeChatLink, toChatMessages } from "@/lib/chat";

const messageComponents: Components = {
  a: ({ href, children }) => {
    const target = safeChatLink(href);
    if (target?.kind === "booking")
      return (
        <Link
          to="/book/"
          search={target.service ? { service: target.service } : {}}
          className="underline underline-offset-4"
        >
          {children}
        </Link>
      );
    if (target?.kind === "page")
      return (
        <Link to={target.page} className="underline underline-offset-4">
          {children}
        </Link>
      );
    if (target?.kind === "phone")
      return (
        <a href="tel:830-500-5791" className="underline underline-offset-4">
          {children}
        </a>
      );
    if (target?.kind === "email")
      return (
        <a
          href="mailto:management@tntdomestics.com"
          className="underline underline-offset-4"
        >
          Email Us
        </a>
      );
    return <span>{children}</span>;
  },
};

export default function Chatbot({ session }: { session: Session | null }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const owner = useRef(session?.user.id);
  owner.current = session?.user.id;

  useEffect(() => {
    setMessages([]);
    setError("");
    setInput("");
    setPending(false);
  }, [session?.user.id]);

  useEffect(() => {
    if (!open || !session || pending) return;
    let cancelled = false;
    setLoading(true);
    fetch("/api/chat/", {
      headers: { Authorization: `Bearer ${session.access_token}` },
    })
      .then(async (response) => {
        if (!response.ok)
          throw new Error(
            "Unable to load your saved chat. Please try reopening it.",
          );
        const result: {
          messages: { id: string; role: string; content: string }[];
        } = await response.json();
        if (!cancelled) setMessages(toChatMessages(result.messages));
      })
      .catch((failure: unknown) => {
        if (!cancelled)
          setError(
            failure instanceof Error ? failure.message : "Unable to load chat.",
          );
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
          textarea.current?.focus();
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, session, pending]);

  async function signIn(provider: "google" | "lovable") {
    setSigningIn(true);
    setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.error) setError("Sign-in didn’t finish. Please try again.");
    } catch {
      setError(
        "Sign-in is unavailable right now. You can still call or request a quote.",
      );
    } finally {
      setSigningIn(false);
    }
  }

  async function send(text: string) {
    if (!session || pending || loading || !text.trim()) return;
    const userId = session.user.id;
    const requestId = crypto.randomUUID();
    const assistantId = `${requestId}-reply`;
    const original = text.trim();
    setInput("");
    setError("");
    setPending(true);
    setMessages((previous) => [
      ...previous,
      {
        id: requestId,
        role: "user",
        parts: [{ type: "text", text: original }],
      },
    ]);
    textarea.current?.focus();
    let completed = false;
    let answer = "";
    try {
      const response = await fetch("/api/chat/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ requestId, text: original }),
      });
      if (!response.ok) {
        const result: { error?: string } = await response.json();
        throw new Error(
          result.error ?? "The assistant is unavailable right now.",
        );
      }
      if (!response.body) throw new Error("The reply could not be opened.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event = chatEvent.parse(JSON.parse(line));
          if (owner.current !== userId) continue;
          if (event.type === "error") {
            setMessages((previous) =>
              previous.filter((message) => message.id !== assistantId),
            );
            throw new Error(event.message);
          }
          if (event.type === "delta") {
            answer += event.text;
            const currentAnswer = answer;
            setMessages((previous) => [
              ...previous.filter((message) => message.id !== assistantId),
              {
                id: assistantId,
                role: "assistant",
                parts: [{ type: "text", text: currentAnswer }],
              },
            ]);
          }
          if (event.type === "done") completed = true;
        }
        if (done) break;
      }
      if (!completed)
        throw new Error(
          "The connection ended before the reply finished. Reopen chat to check saved messages before sending again.",
        );
    } catch (failure) {
      if (owner.current === userId) {
        setError(
          failure instanceof Error
            ? failure.message
            : "The reply could not finish. Please call us or request a quote.",
        );
        setInput(original);
        setMessages((previous) =>
          previous.filter((message) => message.id !== assistantId),
        );
      }
    } finally {
      if (owner.current === userId) {
        setPending(false);
        textarea.current?.focus();
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-5 right-5 z-40 rounded-full shadow-xl"
          aria-label="Chat with TNT Domestics"
        >
          <MessageCircle aria-hidden="true" /> <span>Chat with us</span>
        </Button>
      </DialogTrigger>
      <DialogContent
        className="flex h-[min(720px,calc(100dvh-32px))] w-[calc(100%-24px)] max-w-md flex-col gap-0 overflow-hidden rounded-2xl p-0"
        onOpenAutoFocus={(event) => {
          if (session) {
            event.preventDefault();
            textarea.current?.focus();
          }
        }}
      >
        <div className="border-b border-border p-5 pr-12">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt=""
              width="42"
              height="42"
              className="h-11 w-11 object-contain"
            />
            <DialogTitle>TNT Domestics Assistant</DialogTitle>
          </div>
          <DialogDescription className="mt-2">
            AI help with cleaning services, coverage and quotes.
          </DialogDescription>
        </div>
        <div className="flex gap-3 border-b border-border px-5 py-3 text-sm">
          <Link
            to="/book/"
            onClick={() => setOpen(false)}
            className="font-semibold text-primary underline underline-offset-4"
          >
            Request a Quote
          </Link>
          <a
            href="tel:830-500-5791"
            className="flex items-center gap-1 font-semibold text-primary underline underline-offset-4"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Us
          </a>
        </div>
        {!session ? (
          <div className="flex flex-1 flex-col justify-center gap-4 p-6">
            <h3 className="text-xl font-semibold">How can we help?</h3>
            <p className="text-sm text-muted-foreground">
              Ask about cleaning services and your next step. Sign in to keep
              your conversation private and return to it later.
            </p>
            <Button
              variant="outline"
              className="h-11 gap-2.5 border-[#747775] bg-white font-medium text-[#1F1F1F] hover:bg-[#F2F2F2]"
              disabled={signingIn}
              onClick={() => signIn("google")}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px]"
              >
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
              Continue with Google
            </Button>
            <Button
              variant="outline"
              className="h-11"
              disabled={signingIn}
              onClick={() => signIn("lovable")}
            >
              <LovableMark className="h-[18px] w-[18px]" />
              Continue with Lovable
            </Button>
          </div>
        ) : (
          <>
            <Conversation
              className="min-h-0"
              initial="instant"
              resize="instant"
              aria-label="Your saved conversation"
            >
              <ConversationContent className="gap-5 p-5">
                {loading ? (
                  <p role="status">Loading your saved chat…</p>
                ) : (
                  <>
                    {!messages.length && (
                      <div className="space-y-3">
                        <p className="text-sm">
                          Hi! I’m TNT Domestics’ AI assistant. What cleaning
                          service are you looking for?
                        </p>
                        <div className="flex flex-col gap-2">
                          {[
                            "What services do you offer?",
                            "Do you serve my area?",
                            "How do I request a quote?",
                          ].map((question) => (
                            <Button
                              key={question}
                              variant="outline"
                              className="h-auto justify-start whitespace-normal py-3 text-left"
                              disabled={pending}
                              onClick={() => send(question)}
                            >
                              {question}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}
                    {messages.map((message) => (
                      <Message
                        key={message.id}
                        from={message.role}
                        data-testid={
                          message.role === "assistant"
                            ? "chat-assistant-message"
                            : "chat-user-message"
                        }
                      >
                        <span className="sr-only">
                          {message.role === "user" ? "You" : "TNT Assistant"}
                        </span>
                        <MessageContent
                          className={
                            message.role === "user"
                              ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                              : ""
                          }
                        >
                          {message.parts.map((part, index) =>
                            part.type === "text" ? (
                              <MessageResponse
                                key={index}
                                components={messageComponents}
                                className="break-words [&_a]:underline"
                              >
                                {part.text}
                              </MessageResponse>
                            ) : null,
                          )}
                        </MessageContent>
                      </Message>
                    ))}
                    {pending && messages.at(-1)?.role !== "assistant" && (
                      <div role="status">
                        <Shimmer>Preparing your answer…</Shimmer>
                      </div>
                    )}
                  </>
                )}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
            <div className="border-t border-border p-4">
              <PromptInput onSubmit={(message) => send(message.text)}>
                <PromptInputTextarea
                  ref={textarea}
                  aria-label="Your message"
                  placeholder="Ask about a cleaning service…"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  maxLength={2000}
                  className="min-h-20 text-base"
                />
                <PromptInputFooter className="justify-end">
                  <PromptInputSubmit
                    status={pending ? "submitted" : "ready"}
                    aria-label="Send message"
                    disabled={pending || loading || !input.trim()}
                    className="h-10 w-10 shrink-0"
                  />
                </PromptInputFooter>
              </PromptInput>
              <Button
                variant="link"
                className="mt-1 h-8 px-0 text-xs"
                disabled={pending}
                onClick={async () => {
                  await supabase.auth.signOut();
                }}
              >
                Sign out
              </Button>
            </div>
          </>
        )}
        {error && (
          <p role="alert" className="px-5 pb-3 text-sm text-destructive">
            {error}
          </p>
        )}
        <p className="px-5 pb-4 text-xs text-muted-foreground">
          AI answers may be incorrect. No appointment is confirmed here.
          Messages are saved and sent to our AI service to answer you. Don’t
          share sensitive details.{" "}
          <Link
            to="/privacy/"
            className="underline"
            onClick={() => setOpen(false)}
          >
            Privacy policy
          </Link>
        </p>
      </DialogContent>
    </Dialog>
  );
}
