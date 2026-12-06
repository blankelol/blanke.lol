import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { RevealText } from "@/components/reveal-text"
import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"

import { CopyForLLM } from "@/components/copy-for-llm"
import { Newsletter } from "@/components/newsletter"
import { Reactions } from "@/components/reactions"
import { ViewCount } from "@/components/view-count"
import { coverUrl, formatDate, getPost, getPosts, postMarkdown } from "@/lib/blog"
import { site } from "@/content/site"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const image = coverUrl(post)
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      siteName: new URL(site.url).host,
      publishedTime: post.date,
      authors: [site.name],
      images: [{ url: image, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()

  const meta = `${formatDate(post.date)} · ${post.readingTime} min read`
  // The sign-up only shows once Loops is connected
  const newsletter = Boolean(process.env.LOOPS_API_KEY || process.env.LOOPS_FORM_ID)

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-16 motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4">
      <Link
        href="/blog"
        className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        ← Blog
      </Link>

      <article className="mt-8 flex flex-col gap-8">
        <div className="aspect-[1200/630] overflow-hidden rounded-3xl border bg-muted">
            <Image
              src={coverUrl(post)}
              alt=""
              width={1200}
              height={630}
              priority
              className="size-full object-cover"
            />
          </div>

        <header className="flex flex-col gap-2">
          <p className="text-sm text-muted-foreground">
            <time dateTime={post.date}>
              {meta}
            </time>
            <ViewCount slug={post.slug} track />
          </p>
          <h1 className="reveal text-3xl font-semibold tracking-tight sm:text-4xl">
            <RevealText text={post.title} />
          </h1>
          {post.description && (
            <p className="text-lg leading-relaxed text-muted-foreground">
              {post.description}
            </p>
          )}
        </header>

        <div className="border-b pb-8">
          <CopyForLLM
            markdown={postMarkdown(post.slug)!}
            markdownUrl={`${site.url}/blog/${post.slug}.md`}
          />
        </div>

        <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:tracking-tight prose-a:underline-offset-4 prose-img:rounded-2xl prose-code:before:content-none prose-code:after:content-none prose-code:font-normal prose-pre:border prose-pre:bg-muted prose-pre:text-foreground">
          <MDXRemote
            source={post.content}
          />
        </div>

        <footer className="flex flex-col gap-3 border-t pt-8">
          <p className="text-sm text-muted-foreground">
            Enjoyed this post?
          </p>
          <Reactions slug={post.slug} />
        </footer>

        {newsletter && <Newsletter />}
      </article>
    </main>
  )
}
