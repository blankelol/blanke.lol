import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

import { site } from "@/content/site"

// Every .mdx file in content/blog is one post. The file name is the URL:
// content/blog/hello-world.mdx -> /blog/hello-world
const dir = path.join(process.cwd(), "content/blog")

export type PostMeta = {
  slug: string
  title: string
  description: string
  date: string
  cover?: string
  readingTime: number
}

export type Post = PostMeta & { content: string }

function read(file: string): Post {
  const slug = file.replace(/\.mdx$/, "")
  const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"))
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? ""),
    cover: data.cover ? String(data.cover) : undefined,
    readingTime: Math.max(1, Math.round(content.split(/\s+/).filter(Boolean).length / 200)),
    content,
  }
}

export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map(read)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((post) => post.slug === slug)
}

// Own image from the frontmatter if set, otherwise the generated cover
export function coverUrl(post: PostMeta) {
  return post.cover ?? `/blog/${post.slug}/cover.png`
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

// The post as plain Markdown: used by /blog/<slug>.md and the "Copy for LLM" button
export function postMarkdown(slug: string) {
  const post = getPost(slug)
  if (!post) return null
  return `# ${post.title}

> ${post.description}

By ${site.name} · ${post.date} · ${site.url}/blog/${post.slug}

${post.content.trim()}
`
}
