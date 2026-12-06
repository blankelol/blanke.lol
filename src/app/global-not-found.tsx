import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { RevealText, RevealWords } from "@/components/reveal-text"
import "./globals.css"

import { inter } from "@/lib/fonts"

import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: `Not found · ${site.name}`,
  robots: { index: false },
}

export default function NotFound() {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-8 px-6 py-16 reveal-words motion-safe:animate-in motion-safe:duration-700 motion-safe:fade-in motion-safe:slide-in-from-bottom-4">
            <div className="aspect-square w-28 overflow-hidden rounded-3xl bg-muted">
              <Image
                src={site.avatar.light}
                alt=""
                width={480}
                height={480}
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-medium tabular-nums text-muted-foreground">
                <RevealWords text="404" />
              </p>
              <h1 className="reveal text-3xl font-semibold tracking-tight sm:text-4xl">
                <RevealText text="Nothing to fetch here." />
              </h1>
              <p className="text-lg leading-relaxed text-muted-foreground">
                <RevealWords text="The page you’re looking for doesn’t exist or has moved." from={1} />
              </p>
            </div>
            <div className="flex gap-4 text-sm">
              <Link href="/" className="font-medium underline underline-offset-4">
                <RevealWords text="Back home" from={11} />
              </Link>
              <Link
                href="/blog"
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <RevealWords text="Read the blog" from={13} />
              </Link>
            </div>
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
