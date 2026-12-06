import { getPost } from "@/lib/blog"
import { ensureSchema, sql, voterId } from "@/lib/db"

export const dynamic = "force-dynamic"

// Counts this visitor once for the post and returns the total
export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!sql) return Response.json({ error: "Views are not configured" }, { status: 503 })
  if (!getPost(slug)) return Response.json({ error: "Unknown post" }, { status: 404 })

  await ensureSchema()
  await sql`INSERT INTO views (slug, voter) VALUES (${slug}, ${voterId(request)}) ON CONFLICT DO NOTHING`
  const [row] = (await sql`SELECT count(*)::int AS views FROM views WHERE slug = ${slug}`) as {
    views: number
  }[]
  return Response.json({ views: row.views }, { headers: { "Cache-Control": "no-store" } })
}
