/* ================================================================== */
/*  Shared chat domain types                                            */
/*  Imported by both the useChat hook and the ChatInterface component  */
/* ================================================================== */

export type Role = "user" | "assistant"

export interface Message {
  id:        string
  role:      Role
  content:   string
  createdAt: Date
}
