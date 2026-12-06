"use client"

import { useEffect, useState } from "react"

const format = (n: number) =>
  new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n)

// One request for all counts, shared by every post on the blog page
let all: Promise<Record<string, number> | null> | null = null
const loadAll = () =>
  (all ??= fetch("/api/views")
    .then((res) => (res.ok ? res.json() : null))
    .catch(() => null))

// " · 1.2K views". `track` counts the current visitor (use it on the post page only).
// Stays empty until the database is connected.
export function ViewCount({ slug, track = false }: { slug: string; track?: boolean }) {
  const [views, setViews] = useState<number | null>(null)

  useEffect(() => {
    if (track) {
      fetch(`/api/views/${slug}`, { method: "POST" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => data && setViews(data.views))
        .catch(() => {})
    } else {
      loadAll().then((counts) => counts && setViews(counts[slug] ?? 0))
    }
  }, [slug, track])

  if (views === null) return null
  return (
    <span className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
      <span aria-hidden> · </span>
      {format(views)} {views === 1 ? "view" : "views"}
    </span>
  )
}
