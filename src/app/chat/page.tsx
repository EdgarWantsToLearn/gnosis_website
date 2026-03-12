import type { Metadata } from "next"
import ChatInterface from "@/components/chat/ChatInterface"

export const metadata: Metadata = {
  title: "Chat",
  description: "Talk to Gnosis — your intelligent AI companion.",
}

export default function ChatPage() {
  return <ChatInterface />
}
