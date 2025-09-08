import React, { useEffect, useRef, useState } from "react"
import Sidebar from "./Sidebar"
import Message from "./Message"
import Composer from "./Composer"

export type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: string
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "Hi! Send me a message — I’ll ask the API and show its reply.",
      timestamp: new Date().toISOString()
    }
  ])
  const [loading, setLoading] = useState(false)

  // Desktop (md+) collapsible rail
  const [sidebarOpen, setSidebarOpen] = useState(true)
  // Mobile (<md) overlay drawer
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const listRef = useRef<HTMLDivElement>(null)

  // Auto-scroll on new messages
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, loading])

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileSidebarOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileSidebarOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = "hidden"
      return () => { document.body.style.overflow = prev }
    }
  }, [mobileSidebarOpen])

  async function sendMessage(content: string) {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date().toISOString()
    }

    setMessages((m) => [...m, userMsg])
    setLoading(true)

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content })
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: { reply: string; timestamp?: string } = await res.json()

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply ?? "message received",
        timestamp: data.timestamp ?? new Date().toISOString()
      }
      setMessages((m) => [...m, assistantMsg])
    }
    catch (err: unknown) {
      let message = "Unknown error"
      if (err instanceof Error) {
        message = err.message
      } else if (typeof err === "string") {
        message = err
      }
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `⚠️ Error contacting API: ${message}`,
          timestamp: new Date().toISOString()
        }
      ])
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen w-full">
      {/* Desktop rail (md+) */}
      <aside
        className={[
          "hidden md:flex md:flex-col border-r bg-white transition-all duration-200 ease-in-out",
          sidebarOpen ? "md:w-64" : "md:w-16"
        ].join(" ")}
        aria-label="Sidebar"
      >
        <div className="md:block">
          {/* In collapsed state show only avatar bubble */}
          {sidebarOpen ? (
            <Sidebar />
          ) : (
            <div className="p-4">
              <div className="h-8 w-8 rounded-full bg-gray-200" />
            </div>
          )}
        </div>
      </aside>

      {/* Mobile overlay drawer (<md) */}
      <div
        className={[
          "fixed inset-0 z-50 md:hidden transition-opacity",
          mobileSidebarOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        ].join(" ")}
        aria-hidden={!mobileSidebarOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setMobileSidebarOpen(false)}
        />
        {/* Panel */}
        <div
          className={[
            "absolute inset-y-0 left-0 w-72 bg-white shadow-xl ring-1 ring-black/5",
            "transform transition-transform duration-200 ease-in-out",
            mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"
          ].join(" ")}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="font-semibold">Chats</div>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border bg-white hover:bg-gray-50"
                aria-label="Close menu"
                title="Close"
              >
                {/* X icon */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>

      {/* Main chat */}
      <main className="flex flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center gap-2 border-b p-4">
          {/* Mobile: open drawer */}
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border bg-white hover:bg-gray-50"
            aria-label="Open menu"
            title="Open menu"
          >
            {/* hamburger */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Desktop: collapse/expand rail */}
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="hidden md:inline-flex items-center justify-center h-9 w-9 rounded-md border bg-white hover:bg-gray-50"
            aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            title={sidebarOpen ? "Collapse" : "Expand"}
          >
            {/* chevron */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              {sidebarOpen ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
            </svg>
          </button>

          <h1 className="text-lg font-semibold">Chat</h1>
        </header>

        {/* Messages */}
        <div ref={listRef} className="flex-1 overflow-y-auto bg-gray-50">
          <div className="mx-auto max-w-3xl px-4 py-6 space-y-4">
            {messages.map((m) => (
              <Message key={m.id} message={m} />
            ))}
            {loading && (
              <div className="flex">
                <div className="mr-3 mt-1 h-8 w-8 shrink-0 rounded-full bg-gray-200" />
                <div className="inline-block rounded-2xl rounded-tl-none bg-white p-3 shadow-sm ring-1 ring-gray-200">
                  <div className="flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-gray-300 animate-pulse" />
                    <span className="inline-block h-2 w-2 rounded-full bg-gray-300 animate-pulse" />
                    <span className="inline-block h-2 w-2 rounded-full bg-gray-300 animate-pulse" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Composer */}
        <Composer onSendMessage={sendMessage} />
      </main>
    </div>
  )
}