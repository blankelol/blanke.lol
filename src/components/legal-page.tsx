import Link from "next/link"

import { RevealText } from "@/components/reveal-text"

// Shared layout for Impressum and Datenschutz
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main
      lang="de"
      className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 py-16 motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4"
    >
      <Link
        href="/"
        className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        ← Benjamin Blanke
      </Link>
      <h1 className="reveal mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">
        <RevealText text={title} />
      </h1>
      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert prose-headings:tracking-tight prose-h2:mt-10 prose-h2:text-lg prose-a:underline-offset-4">
        {children}
      </div>
    </main>
  )
}

// Subtle highlight, used for the address
export function Mark({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-foreground/10 px-1 text-foreground">{children}</mark>
}
