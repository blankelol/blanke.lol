"use client"

import { useEffect, useState } from "react"
import { siGithub } from "simple-icons"

type Push = { repo: string; url: string; pushedAt: string }

function timeAgo(date: string, now: number) {
  const s = Math.max(0, Math.round((now - new Date(date).getTime()) / 1000))
  const units: [number, string][] = [
    [60 * 60 * 24 * 365, "year"],
    [60 * 60 * 24 * 30, "month"],
    [60 * 60 * 24 * 7, "week"],
    [60 * 60 * 24, "day"],
    [60 * 60, "hr"],
    [60, "min"],
  ]
  for (const [size, unit] of units) {
    const n = Math.floor(s / size)
    if (n >= 1) return `${n} ${unit}${n === 1 || unit === "min" || unit === "hr" ? "" : "s"} ago`
  }
  return "just now"
}

// "Last pushed owner/repo · 5 minutes ago", always on one line.
// The repo name shortens with "…" when the screen is too narrow.
export function LastPush() {
  const [push, setPush] = useState<Push | null>(null)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    fetch("/api/github")
      .then((res) => (res.ok ? res.json() : null))
      .then(setPush)
      .catch(() => setPush(null))
    const timer = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex h-5 min-w-0 items-center text-[13px] text-muted-foreground">
      {push && (
        <a
          href={push.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-w-0 items-center gap-1 whitespace-nowrap motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="mr-0.5 size-3.5 shrink-0 -translate-y-[1.5px]">
            <path d={siGithub.path} />
          </svg>
          <span className="shrink-0">Last pushed</span>
          <span className="min-w-0 truncate font-medium text-foreground underline-offset-4 group-hover:underline">
            {push.repo}
          </span>
          <span className="shrink-0" aria-hidden>·</span>
          <span className="shrink-0">{timeAgo(push.pushedAt, now)}</span>
        </a>
      )}
    </div>
  )
}
