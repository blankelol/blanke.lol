import type { Metadata } from "next"
import Link from "next/link"
import { countWords, RevealText, RevealWords } from "@/components/reveal-text"

import { ViewCount } from "@/components/view-count"
import { getPosts } from "@/lib/blog"
import { site } from "@/content/site"

const description = `Notes and write-ups by ${site.name}.`

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: `Blog · ${site.name}`,
    description,
    siteName: new URL(site.url).host,
    images: [site.avatar.light],
  },
  twitter: { card: "summary" },
}

const shortDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric" })

export default function BlogIndex() {
  const posts = getPosts()

  // Word order for the blur-in, top to bottom
  let w = 1 + countWords(site.name)
  const next = (text: string) => {
    const from = w
    w += countWords(text)
    return from
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-16 reveal-words motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4">
      <Link
        href="/"
        className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        <RevealWords text={`← ${site.name}`} />
      </Link>

      <h1 className="reveal mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">
        <RevealText text="Blog" />
      </h1>

      {posts.length === 0 ? (
        <p className="mt-6 text-muted-foreground">
          <RevealWords text="No posts yet." from={w} />
        </p>
      ) : (
        <ul className="mt-10 flex flex-col divide-y border-y">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-1 py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-semibold tracking-tight underline-offset-4 group-hover:underline">
                    <RevealWords text={post.title} from={next(post.title)} />
                  </h2>
                  <time dateTime={post.date} className="shrink-0 text-sm text-muted-foreground">
                    <RevealWords text={shortDate(post.date)} from={next(shortDate(post.date))} />
                  </time>
                </div>
                {post.description && (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    <RevealWords text={post.description} from={next(post.description)} />
                  </p>
                )}
                <p className="text-sm text-muted-foreground/70">
                  {post.readingTime} min read
                  <ViewCount slug={post.slug} />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
