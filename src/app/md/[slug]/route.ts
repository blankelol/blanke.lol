import { getPosts, postMarkdown } from "@/lib/blog"

// Raw Markdown of a post, reachable at /blog/<slug>.md
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const markdown = postMarkdown((await params).slug)
  if (!markdown) return new Response("Not found", { status: 404 })
  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
