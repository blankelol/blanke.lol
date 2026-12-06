import type { Metadata } from "next"
import "../globals.css"

import { inter } from "@/lib/fonts"

import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/content/site"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.bio,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: site.name }] },
  },
  openGraph: {
    type: "profile",
    url: site.url,
    title: site.name,
    description: site.bio,
    siteName: new URL(site.url).host,
    images: [site.avatar.light],
  },
  twitter: {
    card: "summary",
    images: [site.avatar.light],
  },
}

const discordEmbed = {
  component: {
    type: 17,
    components: [
      {
        type: 9,
        components: [
          {
            type: 10,
            content: `## [${site.name}](${site.url})\n${site.bio}`,
          },
        ],
        accessory: {
          type: 11,
          media: { url: new URL(site.avatar.light, site.url).href },
        },
      },
      {
        type: 1,
        components: [
          { type: 2, style: 5, url: site.url, label: "Visit" },
          { type: 2, style: 5, url: `${site.url}/blog`, label: "Blog" },
          { type: 2, style: 5, url: "https://velmont.agency", label: "Velmont" },
          { type: 2, style: 5, url: "https://waveserv.com", label: "WaveServ" },
        ],
      },
    ],
  },
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          id="discord:component-embed"
          type="application/json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(discordEmbed).replace(/</g, "\\u003c"),
          }}
        />
      </head>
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
