import type { Metadata } from "next"
import "../globals.css"

import { inter } from "@/lib/fonts"

import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/content/site"

// The blog has its own root layout so posts get a normal link preview
// (title, text and big cover image) instead of the home page's Discord card.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: {
    types: { "application/rss+xml": [{ url: "/feed.xml", title: site.name }] },
  },
  title: { default: `Blog · ${site.name}`, template: `%s · ${site.name}` },
}

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
