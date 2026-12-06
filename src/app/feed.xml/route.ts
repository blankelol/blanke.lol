import { coverUrl, getPosts } from "@/lib/blog"
import { site } from "@/content/site"

// RSS feed at /feed.xml, rebuilt on every deploy
export const dynamic = "force-static"

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

export function GET() {
  const items = getPosts()
    .map((post) => {
      const url = `${site.url}/blog/${post.slug}`
      const cover = new URL(coverUrl(post), site.url).href
      return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escape(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <enclosure url="${escape(cover)}" type="${cover.endsWith(".png") ? "image/png" : "image/jpeg"}" length="0" />
    </item>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.name)}</title>
    <link>${site.url}/blog</link>
    <description>${escape(site.bio)}</description>
    <language>en</language>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  })
}
