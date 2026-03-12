"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { Message } from "@/types/chat"

/* ================================================================== */
/*  Mock response pool                                                  */
/*  Responses are picked deterministically from the pool by hashing    */
/*  the user's message, so the same input always gets the same reply.  */
/* ================================================================== */

const MOCK_RESPONSES: readonly string[] = [
  // 0 — General knowledge
  "Great question! Here's a breakdown:\n\n**Key insight:** This topic is more nuanced than it first appears — there are several interconnected factors at play.\n\n**What you should know:**\n- The foundational principles are well-established\n- Recent developments have shifted how experts approach this\n- Practical applications vary significantly by context\n\n*This is a demo response. The live Gnosis AI will deliver precise, sourced answers tailored to your exact question.*",

  // 1 — Code / technical
  "Good technical question! Here's how I'd approach this:\n\n```ts\n// Pseudocode illustrating the core logic\nfunction solve(input: unknown) {\n  // 1. Validate and normalise\n  // 2. Apply the algorithm\n  // 3. Return a well-typed result\n}\n```\n\n**Key considerations:** type safety, edge cases, and performance trade-offs all matter here.\n\n*The live Gnosis AI will write and explain real, runnable code specific to your exact problem.*",

  // 2 — Research / analysis
  "Here's an analytical perspective:\n\n**Core argument:** The evidence points in a clear direction, though nuance matters.\n\n**Supporting points:**\n1. Primary sources consistently show this pattern\n2. Counter-arguments exist but are generally weaker\n3. The practical implications are significant\n\n**Bottom line:** This is a well-studied area with clear expert consensus.\n\n*Full Gnosis responses will cite sources and adjust depth to your expertise level.*",

  // 3 — Creative / writing
  "Here's a draft to get you started:\n\n---\n*The cursor blinked against the dark screen, waiting. She had three minutes to write the sentence that would change everything.*\n---\n\nNotice how the opening creates **immediate tension** through time pressure and high stakes — two reliable hooks for any reader.\n\n*The live Gnosis AI will generate full drafts, suggest revisions, and match your specific voice and style.*",

  // 4 — Concise factual
  "**Short answer:** Yes, with important caveats.\n\n**Longer answer:** The principle holds in most standard cases but breaks down at the edges — specifically when:\n\n- The core assumptions don't fully hold\n- Scale changes the underlying dynamics\n- External factors introduce meaningful noise\n\nThink of it as a useful model rather than an absolute rule.\n\n*Gnosis will give you exact figures, citations, and domain-specific context when fully integrated.*",

  // 5 — Deep-dive / structured
  "This deserves a thorough answer. Let me structure it:\n\n**Background:** The history here is richer than most people realise, dating back further than the modern framing suggests.\n\n**Current understanding:** The field has converged on a few key principles:\n1. Simplicity often beats complexity in practice\n2. Context determines which approach wins\n3. The best solutions are reversible\n\n**My recommendation:** Start with the simplest version that could work, then iterate based on real feedback.\n\n*This is a demo. Gnosis will tailor this depth and framing to your specific context and background.*",
]

/** Deterministic pick: same user message → same mock reply */
function pickResponse(content: string): string {
  const hash = Array.from(content).reduce(
    (acc, ch) => (acc * 31 + ch.charCodeAt(0)) >>> 0,
    0,
  )
  return MOCK_RESPONSES[hash % MOCK_RESPONSES.length]
}

/* ================================================================== */
/*  Welcome message factory                                             */
/*  Called as a function so every reset gets a fresh `createdAt`.      */
/* ================================================================== */

function makeWelcomeMessage(): Message {
  return {
    id:        "welcome",
    role:      "assistant",
    content:   "Hello! I'm **Gnosis**, your intelligent AI companion.\n\nI can help you with deep research, complex analysis, creative writing, coding challenges, and much more.\n\nWhat would you like to explore today?",
    createdAt: new Date(),
  }
}

/* ================================================================== */
/*  Public API                                                          */
/* ================================================================== */

export interface UseChatReturn {
  /** Ordered list of messages in the current conversation */
  messages:      Message[]
  /** True while Gnosis is "typing" a response */
  isTyping:      boolean
  /**
   * Append a user message, set isTyping, wait 2 s, append a mock
   * Gnosis response, then clear isTyping.
   * Safe to call fire-and-forget — errors are swallowed for AbortError.
   */
  sendMessage:   (content: string) => void
  /** Reset the conversation to just the welcome message */
  resetMessages: () => void
}

/* ================================================================== */
/*  Hook                                                                */
/* ================================================================== */

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>(() => [makeWelcomeMessage()])
  const [isTyping, setIsTyping] = useState(false)

  /**
   * Holds the AbortController for the current pending response.
   * Aborting it cancels the 2-second timer so a mid-flight response
   * never lands in a freshly reset conversation.
   */
  const abortRef   = useRef<AbortController | null>(null)
  const mountedRef = useRef(true)

  /* Mark unmounted so we never set state after the component is gone */
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      abortRef.current?.abort()
    }
  }, [])

  /* ── sendMessage ─────────────────────────────────────────────────── */
  const sendMessage = useCallback((content: string) => {
    const trimmed = content.trim()
    if (!trimmed) return

    /* 1. Append the user's message immediately */
    const userMessage: Message = {
      id:        `u-${Date.now()}`,
      role:      "user",
      content:   trimmed,
      createdAt: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])

    /* 2. Signal that Gnosis is typing */
    setIsTyping(true)

    /* 3. Cancel any previous in-flight response */
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    /* 4. Async work — kept outside the hook body to avoid async state issues */
    const run = async () => {
      try {
        /* Exactly 2-second delay as specified */
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(resolve, 2_000)
          controller.signal.addEventListener("abort", () => {
            clearTimeout(timer)
            reject(new DOMException("Aborted", "AbortError"))
          })
        })

        /* Guard: skip if unmounted or aborted after the timer resolved */
        if (!mountedRef.current || controller.signal.aborted) return

        /* 5. Append the mock Gnosis response */
        const reply: Message = {
          id:        `a-${Date.now()}`,
          role:      "assistant",
          content:   pickResponse(trimmed),
          createdAt: new Date(),
        }
        setMessages((prev) => [...prev, reply])
      } catch (err) {
        /* Swallow AbortError — it means the conversation was reset */
        if ((err as DOMException).name !== "AbortError") throw err
      } finally {
        /* 6. Clear typing indicator (unless this request was aborted) */
        if (mountedRef.current && !controller.signal.aborted) {
          setIsTyping(false)
        }
      }
    }

    void run()
  }, []) // no deps — uses only refs and setters (stable identities)

  /* ── resetMessages ───────────────────────────────────────────────── */
  const resetMessages = useCallback(() => {
    /* Cancel any in-flight response so it can't land in the new chat */
    abortRef.current?.abort()
    setMessages([makeWelcomeMessage()])
    setIsTyping(false)
  }, [])

  return { messages, isTyping, sendMessage, resetMessages }
}
