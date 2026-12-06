import { reactionIds, type ReactionId } from "@/components/reaction-icons"
import { getPost } from "@/lib/blog"
import { ensureSchema, sql, voterId } from "@/lib/db"

export const dynamic = "force-dynamic"

type Ctx = { params: Promise<{ slug: string }> }

async function state(slug: string, voter: string) {
  const rows = (await sql!`
    SELECT emoji, count(*)::int AS count, bool_or(voter = ${voter}) AS mine
    FROM reactions WHERE slug = ${slug} GROUP BY emoji
  `) as { emoji: ReactionId; count: number; mine: boolean }[]

  const counts = Object.fromEntries(reactionIds.map((id) => [id, 0])) as Record<ReactionId, number>
  const mine: ReactionId[] = []
  for (const row of rows) {
    if (!reactionIds.includes(row.emoji)) continue
    counts[row.emoji] = row.count
    if (row.mine) mine.push(row.emoji)
  }
  return { counts, mine }
}

export async function GET(request: Request, { params }: Ctx) {
  const { slug } = await params
  if (!sql) return Response.json({ error: "Reactions are not configured" }, { status: 503 })
  if (!getPost(slug)) return Response.json({ error: "Unknown post" }, { status: 404 })

  await ensureSchema()
  return Response.json(await state(slug, voterId(request)), {
    headers: { "Cache-Control": "no-store" },
  })
}

// Body: { "emoji": "fire" } toggles that reaction for the current visitor
export async function POST(request: Request, { params }: Ctx) {
  const { slug } = await params
  if (!sql) return Response.json({ error: "Reactions are not configured" }, { status: 503 })
  if (!getPost(slug)) return Response.json({ error: "Unknown post" }, { status: 404 })

  const body = (await request.json().catch(() => null)) as { emoji?: string } | null
  const emoji = body?.emoji as ReactionId | undefined
  if (!emoji || !reactionIds.includes(emoji)) {
    return Response.json({ error: "Unknown reaction" }, { status: 400 })
  }

  await ensureSchema()
  const voter = voterId(request)
  const removed = await sql`
    DELETE FROM reactions WHERE slug = ${slug} AND emoji = ${emoji} AND voter = ${voter}
    RETURNING 1
  `
  if (removed.length === 0) {
    await sql`
      INSERT INTO reactions (slug, emoji, voter) VALUES (${slug}, ${emoji}, ${voter})
      ON CONFLICT DO NOTHING
    `
  }

  return Response.json(await state(slug, voter), { headers: { "Cache-Control": "no-store" } })
}
