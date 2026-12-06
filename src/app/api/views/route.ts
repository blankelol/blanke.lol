import { ensureSchema, sql } from "@/lib/db"

export const dynamic = "force-dynamic"

// View counts for all posts: { "slug": 123, ... }
export async function GET() {
  if (!sql) return Response.json({ error: "Views are not configured" }, { status: 503 })
  await ensureSchema()
  const rows = (await sql`SELECT slug, count(*)::int AS views FROM views GROUP BY slug`) as {
    slug: string
    views: number
  }[]
  return Response.json(Object.fromEntries(rows.map((r) => [r.slug, r.views])), {
    headers: { "Cache-Control": "no-store" },
  })
}
