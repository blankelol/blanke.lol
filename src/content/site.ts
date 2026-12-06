export type Platform =
  | "x"
  | "instagram"
  | "threads"
  | "github"
  | "linkedin"
  | "youtube"
  | "tiktok"
  | "twitch"
  | "figma"
  | "notion"

export type Social = {
  platform: Platform
  label: string
  href: string
}

export type IntroPart = string | { text: string; href: string }

const intro: IntroPart[][] = [
  [
    "Building things for the internet from Germany: hosting, Discord bots and websites. Most of my time goes into communities and the tools that help them grow.",
  ],
  [
    "I'm Co-Owner of ",
    { text: "Velmont", href: "https://velmont.agency" },
    ", the home for all of my projects.",
  ],
  [
    "I also run ",
    { text: "WaveServ", href: "https://waveserv.com" },
    ", Minecraft hosting that just works.",
  ],
]

export const site = {
  url: "https://blanke.lol",
  name: "Benjamin Blanke",
  email: "contact@blanke.lol",
  // GitHub username for the "Last pushed" line under the profile
  github: "blankelol",
  intro,
  bio: intro[0].map((part) => (typeof part === "string" ? part : part.text)).join(""),
  avatar: {
    light: "/avatar-light.jpg",
    dark: "/avatar-dark.jpg",
  },
}

// Social Links
export const socials: Social[] = [
  { platform: "github", label: "GitHub", href: "https://github.com/blankelol" },
  { platform: "youtube", label: "YouTube", href: "https://www.youtube.com/@blankelol" },
  { platform: "instagram", label: "Instagram", href: "https://instagram.com/blankelol" },
  { platform: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@blankelol" },
  { platform: "x", label: "X", href: "https://x.com/blankelol" },
  { platform: "twitch", label: "Twitch", href: "https://www.twitch.tv/blankelol" },
]

// Shown under "Projects" on the home page
export const projects = [
  { name: "Velmont", description: "The home for all of my projects", href: "https://velmont.agency" },
  { name: "WaveServ", description: "Minecraft hosting that just works", href: "https://waveserv.com" },
  { name: "Tavi", description: "Discord bot for communities", href: "https://tavi-bot.com" },
]
