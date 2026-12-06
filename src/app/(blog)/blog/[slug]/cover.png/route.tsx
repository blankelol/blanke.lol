import fs from "node:fs"
import path from "node:path"
import { ImageResponse } from "next/og"

import { formatDate, getPost, getPosts } from "@/lib/blog"

// Generates /blog/<slug>/cover.png for every post at build time.
// Used as the cover on the site and as the preview image on Discord & co.
const size = { width: 1200, height: 630 }
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }))
}

const font = (weight: number) =>
  fs.readFileSync(
    path.join(process.cwd(), `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`)
  )

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)!
  const host = "blanke.lol"

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          backgroundImage:
            "linear-gradient(#161616 1px, transparent 1px), linear-gradient(90deg, #161616 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          color: "#fafafa",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, fontWeight: 500 }}>
          <span style={{ color: "#8c8c8c" }}>{formatDate(post.date)}</span>
          <span>{host}</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: post.title.length > 40 ? 64 : 76,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            maxWidth: 1000,
          }}
        >
          {post.title}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: font(500), weight: 500, style: "normal" },
        { name: "Inter", data: font(600), weight: 600, style: "normal" },
      ],
    }
  )
}
