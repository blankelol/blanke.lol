"use client"

import { useState } from "react"

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

type Status = "idle" | "loading" | "done" | "error"

// Newsletter sign-up: just a line with the email field and "Subscribe →"
export function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const company = new FormData(event.currentTarget).get("company")
    setStatus("loading")
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error)
      setStatus("done")
    } catch (error) {
      setMessage(error instanceof Error && error.message ? error.message : "Something went wrong. Try again.")
      setStatus("error")
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex max-w-sm flex-col gap-1">
      <label htmlFor="newsletter-email" className="text-sm text-muted-foreground">
        Newsletter
      </label>

      {status === "done" ? (
        <p className="flex items-center gap-2 border-b pb-1.5 text-lg" role="status">
          <Check /> You’re in. Check your inbox.
        </p>
      ) : (
        <div className="flex items-center gap-3 border-b pb-1.5 transition-colors focus-within:border-foreground/40">
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
              if (status === "error") setStatus("idle")
            }}
            className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground/60"
          />
          {/* Honeypot: hidden from people, bots fill it in */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex shrink-0 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline disabled:opacity-50"
          >
            {status === "loading" ? "Subscribing…" : "Subscribe"} <Arrow />
          </button>
        </div>
      )}

      {status === "error" && (
        <p className="text-sm text-muted-foreground" role="alert">
          {message}
        </p>
      )}
    </form>
  )
}
