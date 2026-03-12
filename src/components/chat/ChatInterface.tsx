"use client"

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUp,
  ChevronDown,
  MessageSquare,
  Menu,
  PenSquare,
  Settings,
  Sparkles,
  Trash2,
  X,
} from "lucide-react"
import type { Variants } from "framer-motion"
import { useChat } from "@/hooks/useChat"
import type { Message } from "@/types/chat"

/* ================================================================== */
/*  Types                                                               */
/* ================================================================== */

/* Message and Role are imported from @/types/chat */

interface Session {
  id:        string
  title:     string
  updatedAt: Date
  active?:   boolean
}

/* ================================================================== */
/*  Constants / mock data                                               */
/* ================================================================== */

const now = Date.now()
const h   = (n: number) => new Date(now - n * 3_600_000)
const d   = (n: number) => new Date(now - n * 86_400_000)

const INITIAL_SESSIONS: Session[] = [
  { id: "s1", title: "Quantum Computing Basics",     updatedAt: new Date(now),  active: true },
  { id: "s2", title: "React Server Components",      updatedAt: h(3) },
  { id: "s3", title: "The French Revolution",        updatedAt: h(9) },
  { id: "s4", title: "Writing a Business Plan",      updatedAt: d(1) },
  { id: "s5", title: "Python vs TypeScript",         updatedAt: d(2) },
  { id: "s6", title: "Mediterranean Diet Guide",     updatedAt: d(4) },
  { id: "s7", title: "Stoic Philosophy Deep Dive",   updatedAt: d(6) },
  { id: "s8", title: "Understanding Black Holes",    updatedAt: d(12) },
  { id: "s9", title: "Startup Pitch Deck Tips",      updatedAt: d(18) },
]

const SUGGESTED_PROMPTS = [
  "Explain quantum entanglement simply",
  "Help me outline a research paper",
  "Debug this TypeScript error",
  "Compare React and Vue in 2025",
] as const

/* ================================================================== */
/*  Utilities                                                           */
/* ================================================================== */

function relativeTime(date: Date): string {
  const secs = Math.floor((Date.now() - date.getTime()) / 1000)
  if (secs < 60)        return "just now"
  if (secs < 3_600)     return `${Math.floor(secs / 60)}m ago`
  if (secs < 86_400)    return `${Math.floor(secs / 3_600)}h ago`
  if (secs < 604_800)   return `${Math.floor(secs / 86_400)}d ago`
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

function getGroup(date: Date): string {
  const diff = (Date.now() - date.getTime()) / 86_400_000
  if (diff < 1)  return "Today"
  if (diff < 2)  return "Yesterday"
  if (diff < 7)  return "Previous 7 days"
  if (diff < 30) return "Previous 30 days"
  return "Older"
}

const GROUP_ORDER = ["Today", "Yesterday", "Previous 7 days", "Previous 30 days", "Older"]

/* Render bold (**text**) and line-breaks in message content */
function renderContent(raw: string) {
  return raw.split("\n").map((line, li, arr) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/)
    return (
      <span key={li}>
        {parts.map((p, pi) =>
          p.startsWith("**") && p.endsWith("**")
            ? <strong key={pi} className="font-semibold text-crisp">{p.slice(2, -2)}</strong>
            : <span key={pi}>{p}</span>
        )}
        {li < arr.length - 1 && <br />}
      </span>
    )
  })
}

/* ================================================================== */
/*  Sub-components                                                      */
/* ================================================================== */

/* ── Gnosis avatar ─────────────────────────────────────────────────── */
function GnosisAvatar({ size = 28 }: { size?: number }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full"
      style={{
        width:  size,
        height: size,
        background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)",
        boxShadow: "0 0 10px rgba(59,130,246,0.35)",
      }}
      aria-hidden="true"
    >
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 28 28" fill="none">
        <ellipse cx="14" cy="14" rx="11" ry="4" stroke="white" strokeWidth="1.3" opacity="0.8" />
        <ellipse cx="14" cy="14" rx="11" ry="4" stroke="white" strokeWidth="1.3" opacity="0.7"
          transform="rotate(60 14 14)" />
        <ellipse cx="14" cy="14" rx="11" ry="4" stroke="white" strokeWidth="1.3" opacity="0.6"
          transform="rotate(120 14 14)" />
        <circle cx="14" cy="14" r="2.5" fill="white" />
      </svg>
    </span>
  )
}

/* ── Typing indicator ──────────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-[5px] px-1 py-1" aria-label="Gnosis is thinking">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block h-2 w-2 rounded-full bg-electric-400"
          animate={{ y: ["0%", "-50%", "0%"] }}
          transition={{ duration: 0.75, delay: i * 0.15, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  )
}

/* ── Single message bubble ─────────────────────────────────────────── */
const BUBBLE_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  show: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: "spring", damping: 24, stiffness: 380, mass: 0.75 },
  },
}

function MessageBubble({
  message,
  isGrouped,
}: {
  message: Message
  isGrouped: boolean
}) {
  const isUser = message.role === "user"

  return (
    <motion.div
      variants={BUBBLE_VARIANTS}
      initial="hidden"
      animate="show"
      className={[
        "flex w-full gap-2.5",
        isUser ? "flex-row-reverse" : "flex-row",
        isGrouped ? "mt-1" : "mt-5",
      ].join(" ")}
    >
      {/* Avatar — hidden for grouped messages & user messages */}
      {!isUser && (
        <div className={isGrouped ? "opacity-0" : "opacity-100"}>
          <GnosisAvatar size={28} />
        </div>
      )}

      {/* Bubble */}
      <div
        className={[
          "flex max-w-[72%] flex-col gap-1 sm:max-w-[65%]",
          isUser ? "items-end" : "items-start",
        ].join(" ")}
      >
        <div
          className={[
            "px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "rounded-[1.125rem] rounded-br-[0.3rem] text-white"
              : "rounded-[1.125rem] rounded-bl-[0.3rem] border border-space-border/70 text-frost",
          ].join(" ")}
          style={
            isUser
              ? {
                  background: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 50%, #4f46e5 100%)",
                  boxShadow: "0 2px 16px rgba(37,99,235,0.30)",
                }
              : {
                  background: "rgba(17, 17, 30, 0.85)",
                  backdropFilter: "blur(8px)",
                }
          }
        >
          {renderContent(message.content)}
        </div>

        {/* Timestamp */}
        <span className="px-1 text-[0.6875rem] text-slate-400">
          {relativeTime(message.createdAt)}
        </span>
      </div>
    </motion.div>
  )
}

/* ── Sidebar session item ──────────────────────────────────────────── */
function SessionItem({
  session,
  onSelect,
  onDelete,
}: {
  session:  Session
  onSelect: (id: string) => void
  onDelete: (id: string) => void
}) {
  const [hovering, setHovering] = useState(false)

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(session.id)}
      onKeyDown={(e) => e.key === "Enter" && onSelect(session.id)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      className={[
        "group relative flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-colors duration-150",
        session.active
          ? "bg-electric-900/60 text-electric-300"
          : "text-steel hover:bg-space-surface/70 hover:text-frost",
      ].join(" ")}
    >
      <MessageSquare size={14} className="shrink-0 opacity-60" aria-hidden="true" />
      <span className="flex-1 truncate">{session.title}</span>

      {/* Delete button — appears on hover */}
      <AnimatePresence>
        {hovering && !session.active && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.12 }}
            onClick={(e) => { e.stopPropagation(); onDelete(session.id) }}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-steel hover:text-danger"
            aria-label={`Delete "${session.title}"`}
          >
            <Trash2 size={12} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ── Sidebar content (shared desktop + mobile) ─────────────────────── */
function SidebarContent({
  sessions,
  onNewChat,
  onSelectSession,
  onDeleteSession,
  onClose,
}: {
  sessions:        Session[]
  onNewChat:       () => void
  onSelectSession: (id: string) => void
  onDeleteSession: (id: string) => void
  onClose?:        () => void
}) {
  /* Group sessions */
  const groups = sessions.reduce<Record<string, Session[]>>((acc, s) => {
    const g = getGroup(s.updatedAt)
    ;(acc[g] ??= []).push(s)
    return acc
  }, {})

  return (
    <div className="flex h-full flex-col">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-3 pb-3 pt-4">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-crisp">
          <GnosisAvatar size={22} />
          Gnosis
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md text-steel hover:text-frost lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* ── New chat ── */}
      <div className="px-3 pb-3">
        <button
          onClick={onNewChat}
          className="group flex w-full items-center gap-2 rounded-lg border border-space-border/60 px-3 py-2.5 text-sm font-medium text-steel transition-all duration-200 hover:border-electric-500/40 hover:text-crisp"
          style={{ background: "rgba(18,18,30,0.5)" }}
        >
          <PenSquare size={14} className="transition-colors group-hover:text-electric-400" aria-hidden="true" />
          New chat
        </button>
      </div>

      <div className="mx-3 mb-3 border-t border-space-border/40" />

      {/* ── Session list ── */}
      <nav className="flex-1 overflow-y-auto px-2 pb-2" aria-label="Chat history">
        {GROUP_ORDER.filter((g) => groups[g]?.length).map((group) => (
          <div key={group} className="mb-3">
            <p className="mb-1 px-3 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-slate-400">
              {group}
            </p>
            {groups[group].map((session) => (
              <SessionItem
                key={session.id}
                session={session}
                onSelect={(id) => { onSelectSession(id); onClose?.() }}
                onDelete={onDeleteSession}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="border-t border-space-border/40 px-3 py-3">
        <button className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-steel transition-colors hover:bg-space-surface/50 hover:text-frost">
          <Settings size={15} aria-hidden="true" />
          Settings
        </button>
      </div>
    </div>
  )
}

/* ── Chat header (top of main panel) ──────────────────────────────── */
function ChatHeader({
  title,
  onMenuClick,
}: {
  title:       string
  onMenuClick: () => void
}) {
  return (
    <div
      className="flex h-14 shrink-0 items-center gap-3 border-b border-space-border/50 px-4"
      style={{ background: "rgba(8,8,18,0.85)", backdropFilter: "blur(12px)" }}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-steel transition-colors hover:bg-space-surface hover:text-frost lg:hidden"
        aria-label="Open chat history"
      >
        <Menu size={18} />
      </button>

      <span className="flex-1 truncate text-sm font-medium text-frost">{title}</span>

      <Sparkles size={16} className="shrink-0 text-electric-400" aria-hidden="true" />
    </div>
  )
}

/* ── Chat input area ───────────────────────────────────────────────── */
function ChatInput({
  value,
  onChange,
  onSend,
  isTyping,
}: {
  value:    string
  onChange: (v: string) => void
  onSend:   () => void
  isTyping: boolean
}) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const canSend = value.trim().length > 0 && !isTyping

  /* Auto-resize textarea */
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = "auto"
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`
  }, [value])

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      if (canSend) onSend()
    }
  }

  return (
    <div
      className="shrink-0 px-4 pb-4 pt-3"
      style={{ background: "rgba(8,8,18,0.92)", backdropFilter: "blur(16px)" }}
    >
      {/* Input shell */}
      <div
        className="relative rounded-2xl border border-space-border/70 transition-[border-color,box-shadow] duration-200 focus-within:border-electric-500/50 focus-within:shadow-[0_0_0_3px_rgba(59,130,246,0.08)]"
        style={{ background: "rgba(17,17,30,0.9)" }}
      >
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Gnosis anything…"
          rows={1}
          aria-label="Message input"
          className="w-full resize-none bg-transparent px-4 pb-10 pt-3.5 text-sm text-frost placeholder:text-slate-400 focus:outline-none"
          style={{ minHeight: "52px", maxHeight: "180px" }}
        />

        {/* Bottom row — hint + send button */}
        <div className="absolute bottom-0 inset-x-0 flex items-center justify-between px-3 pb-3">
          <span className="hidden text-[0.6875rem] text-slate-400 sm:block">
            <kbd className="rounded px-1 font-sans">Enter</kbd> send
            {" · "}
            <kbd className="rounded px-1 font-sans">Shift+Enter</kbd> newline
          </span>

          {/* Send button */}
          <motion.button
            whileTap={canSend ? { scale: 0.88 } : undefined}
            onClick={onSend}
            disabled={!canSend}
            aria-label="Send message"
            className={[
              "ml-auto flex h-8 w-8 items-center justify-center rounded-xl transition-all duration-200",
              canSend
                ? "cursor-pointer text-white shadow-[0_0_14px_rgba(59,130,246,0.35)] hover:shadow-[0_0_22px_rgba(59,130,246,0.55)]"
                : "cursor-not-allowed opacity-30 text-slate-500",
            ].join(" ")}
            style={canSend ? { background: "linear-gradient(135deg, #2563eb, #4f46e5)" } : { background: "rgba(46,46,74,0.5)" }}
          >
            {isTyping
              ? <motion.span className="block h-3.5 w-3.5 rounded-full border-2 border-white/30 border-t-white"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
              : <ArrowUp size={15} strokeWidth={2.5} />
            }
          </motion.button>
        </div>
      </div>
    </div>
  )
}

/* ================================================================== */
/*  Main ChatInterface                                                  */
/* ================================================================== */

export default function ChatInterface() {
  /* ── Chat state owned by the hook ── */
  const { messages, isTyping, sendMessage, resetMessages } = useChat()

  /* ── UI-only state owned by the component ── */
  const [sessions,     setSessions]     = useState<Session[]>(INITIAL_SESSIONS)
  const [input,        setInput]        = useState("")
  const [sidebarOpen,  setSidebarOpen]  = useState(false)
  const [userScrolled, setUserScrolled] = useState(false)

  const feedRef = useRef<HTMLDivElement>(null)

  const activeSession = sessions.find((s) => s.active) ?? sessions[0]

  /* ── Scroll tracking ── */
  const handleFeedScroll = useCallback(() => {
    const el = feedRef.current
    if (!el) return
    setUserScrolled(el.scrollHeight - el.scrollTop - el.clientHeight > 80)
  }, [])

  /* ── Auto-scroll to bottom on new messages / typing state change ── */
  useEffect(() => {
    if (userScrolled) return
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, isTyping, userScrolled])

  const scrollToBottom = useCallback(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: "smooth" })
    setUserScrolled(false)
  }, [])

  /* ── Send: delegate all messaging logic to the hook ── */
  const handleSend = useCallback(() => {
    if (!input.trim() || isTyping) return
    sendMessage(input)
    setInput("")
  }, [input, isTyping, sendMessage])

  /* ── Session actions ── */
  const handleSelectSession = useCallback((id: string) => {
    setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === id })))
  }, [])

  const handleDeleteSession = useCallback((id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }, [])

  const handleNewChat = useCallback(() => {
    const newSession: Session = {
      id:        `s-${Date.now()}`,
      title:     "New conversation",
      updatedAt: new Date(),
      active:    true,
    }
    setSessions((prev) => [newSession, ...prev.map((s) => ({ ...s, active: false }))])
    resetMessages()   // cancels any in-flight response + resets to welcome message
    setInput("")
  }, [resetMessages])

  /* ── Suggested prompt click ── */
  const handleSuggest = useCallback((prompt: string) => {
    setInput(prompt)
  }, [])

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* ================================================================
          DESKTOP SIDEBAR — always visible on lg+
      ================================================================ */}
      <aside
        className="hidden w-[260px] shrink-0 flex-col border-r border-space-border/50 lg:flex"
        style={{ background: "rgba(7,7,16,0.97)" }}
        aria-label="Chat history"
      >
        <SidebarContent
          sessions={sessions}
          onNewChat={handleNewChat}
          onSelectSession={handleSelectSession}
          onDeleteSession={handleDeleteSession}
        />
      </aside>

      {/* ================================================================
          MOBILE DRAWER — slides in from left on sm/md
      ================================================================ */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-30 bg-black/60 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSidebarOpen(false)}
              aria-hidden="true"
            />
            {/* Drawer */}
            <motion.aside
              key="drawer"
              className="fixed inset-y-0 left-0 z-40 flex w-[280px] flex-col border-r border-space-border/60 lg:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              style={{ background: "rgba(7,7,16,0.99)" }}
              aria-label="Chat history"
            >
              <SidebarContent
                sessions={sessions}
                onNewChat={handleNewChat}
                onSelectSession={handleSelectSession}
                onDeleteSession={handleDeleteSession}
                onClose={() => setSidebarOpen(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ================================================================
          MAIN PANEL — header + feed + input
      ================================================================ */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* Chat header */}
        <ChatHeader
          title={activeSession?.title ?? "New conversation"}
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* ── Message feed ── */}
        <div
          ref={feedRef}
          onScroll={handleFeedScroll}
          className="flex-1 overflow-y-auto px-4 py-6 sm:px-6"
          style={{ scrollbarWidth: "thin" }}
        >
          <div className="mx-auto flex max-w-2xl flex-col">

            {messages.map((msg, i) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isGrouped={i > 0 && messages[i - 1].role === msg.role}
              />
            ))}

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  key="typing"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="mt-5 flex items-end gap-2.5"
                >
                  <GnosisAvatar size={28} />
                  <div
                    className="rounded-[1.125rem] rounded-bl-[0.3rem] border border-space-border/70 px-4 py-3"
                    style={{ background: "rgba(17,17,30,0.85)" }}
                  >
                    <TypingIndicator />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Suggested prompts — show only when no user message yet */}
            {messages.length === 1 && !isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSuggest(prompt)}
                    className="group rounded-xl border border-space-border/60 px-4 py-3 text-left text-sm text-steel transition-all duration-200 hover:border-electric-500/35 hover:text-frost"
                    style={{ background: "rgba(17,17,30,0.6)" }}
                  >
                    <span className="mr-1.5 text-electric-500 transition-colors group-hover:text-electric-400">→</span>
                    {prompt}
                  </button>
                ))}
              </motion.div>
            )}

            {/* Scroll anchor */}
            <div className="h-1" aria-hidden="true" />
          </div>
        </div>

        {/* ── Scroll-to-bottom FAB ── */}
        <AnimatePresence>
          {userScrolled && (
            <motion.button
              key="scroll-fab"
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToBottom}
              className="absolute bottom-24 right-6 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-space-border/70 text-steel shadow-lg transition-colors hover:text-crisp"
              style={{ background: "rgba(24,24,42,0.95)" }}
              aria-label="Scroll to latest message"
            >
              <ChevronDown size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* ── Sticky input ── */}
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
          isTyping={isTyping}
        />
      </div>
    </div>
  )
}
