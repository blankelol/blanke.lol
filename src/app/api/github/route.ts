import { site } from "@/content/site"

// Latest push from the public GitHub activity, cached for 5 minutes.
// Optional: set GITHUB_TOKEN in Vercel for a higher API rate limit.
export const revalidate = 300

type Event = {
  type: string
  repo: { name: string }
  created_at: string
}

export async function GET() {
  const res = await fetch(`https://api.github.com/users/${site.github}/events/public?per_page=100`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "blanke.lol",
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    next: { revalidate: 300 },
  }).catch(() => null)

  if (!res?.ok) return Response.json({ error: "GitHub unavailable" }, { status: 502 })

  const events = (await res.json()) as Event[]
  const push = events.find((e) => e.type === "PushEvent")
  if (!push) return Response.json({ error: "No recent pushes" }, { status: 404 })

  return Response.json({
    repo: push.repo.name,
    url: `https://github.com/${push.repo.name}`,
    pushedAt: push.created_at,
  })
}
