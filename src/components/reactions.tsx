"use client"

import { useEffect, useState } from "react"
import { cn } from "cn"

import { reactions, type ReactionId } from "@/components/reaction-icons"

type State = { counts: Record<ReactionId, number>; mine: ReactionId[] }

export function Reactions({ slug }: { slug: string }) {
  const [state, setState] = useState<State | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch(`/api/reactions/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setState)
      .catch(() => setState(null))
  }, [slug])

  // Hidden until the database is connected
  if (!state) return null

  async function toggle(id: ReactionId) {
    if (!state || busy) return
    const had = state.mine.includes(id)
    const previous = state
    // Show the change right away, then sync with the server
    setState({
      counts: { ...state.counts, [id]: state.counts[id] + (had ? -1 : 1) },
      mine: had ? state.mine.filter((m) => m !== id) : [...state.mine, id],
    })
    setBusy(true)
    try {
      const res = await fetch(`/api/reactions/${slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emoji: id }),
      })
      if (!res.ok) throw new Error()
      setState(await res.json())
    } catch {
      setState(previous)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Reactions">
      {reactions.map(({ id, label, Icon }) => {
        const active = state.mine.includes(id)
        return (
          <button
            key={id}
            type="button"
            onClick={() => toggle(id)}
            aria-pressed={active}
            aria-label={`${label} (${state.counts[id]})`}
            title={label}
            className={cn(
              "flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm tabular-nums transition-[color,background-color,border-color,transform] active:scale-95",
              active
                ? "border-foreground bg-foreground text-background"
                : "text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            )}
          >
            <Icon className="size-[18px]" />
            <span>{state.counts[id]}</span>
          </button>
        )
      })}
    </div>
  )
}
