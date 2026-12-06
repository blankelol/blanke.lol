// Custom reaction icons. They use currentColor: white in dark mode, black in light mode.

type IconProps = React.SVGProps<SVGSVGElement>

const base = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
} as const

export function HeartIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21c-.3 0-.6-.1-.8-.3C6.4 16.6 2.5 13.3 2.5 8.9 2.5 6 4.7 3.8 7.4 3.8c1.8 0 3.4.9 4.6 2.5 1.2-1.6 2.8-2.5 4.6-2.5 2.7 0 4.9 2.2 4.9 5.1 0 4.4-3.9 7.7-8.7 11.8-.2.2-.5.3-.8.3Z" />
    </svg>
  )
}

export function FireIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12.6 2.2c.4-.3 1-.1 1.1.4.5 2.4 1.9 3.7 3.2 5.1 1.5 1.6 3.1 3.3 3.1 6.4 0 4.6-3.6 7.9-8 7.9s-8-3.3-8-7.6c0-2.6 1.2-4.5 2.6-5.8.4-.3 1-.1 1.1.4.2 1.2.8 2.2 1.8 2.8-.3-3.6 1-7.2 3.1-9.6Zm-.6 19.8c-1.9 0-3.4-1.4-3.4-3.3 0-1.6 1-2.6 2-3.5.6-.5 1.1-1 1.4-1.6.2-.4.7-.4.9 0 .6 1 1.3 1.6 1.9 2.2.8.8 1.4 1.5 1.4 2.9 0 1.9-1.5 3.3-3.4 3.3Z" />
    </svg>
  )
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10 2.5c.4 0 .7.3.8.7.8 4.1 2 5.3 6 6.1.4.1.7.4.7.8s-.3.7-.7.8c-4 .8-5.2 2-6 6.1-.1.4-.4.7-.8.7s-.7-.3-.8-.7c-.8-4.1-2-5.3-6-6.1-.4-.1-.7-.4-.7-.8s.3-.7.7-.8c4-.8 5.2-2 6-6.1.1-.4.4-.7.8-.7Zm8.5 11.5c.3 0 .5.2.6.5.4 1.9.9 2.4 2.8 2.8.3.1.5.3.5.6s-.2.5-.5.6c-1.9.4-2.4.9-2.8 2.8-.1.3-.3.5-.6.5s-.5-.2-.6-.5c-.4-1.9-.9-2.4-2.8-2.8-.3-.1-.5-.3-.5-.6s.2-.5.5-.6c1.9-.4 2.4-.9 2.8-2.8.1-.3.3-.5.6-.5Z" />
    </svg>
  )
}

export function RocketIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20.6 2.5c.5 0 .9.4.9.9 0 4.6-1.6 8.4-4.9 11.2v3.3c0 .4-.2.7-.5.9l-3.2 2c-.6.4-1.4 0-1.4-.7v-3.2l-4.4-4.4H3.9c-.7 0-1.1-.8-.7-1.4l2-3.2c.2-.3.5-.5.9-.5h3.3C12.2 4.1 16 2.5 20.6 2.5ZM15.5 6.4a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM5.9 16.2c.6-.6 1.6-.6 2.2 0 .6.6.6 1.6 0 2.2-.9.9-3.5 1.7-4.1 1.8-.2 0-.3-.1-.3-.3.1-.6.9-3.2 1.8-4.1Z" />
    </svg>
  )
}

export function SmileIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        fillRule="evenodd"
        d="M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19ZM8.6 8.3a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm6.8 0a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Zm-7.6 5.3c-.5 0-.8.5-.6.9.9 2 2.8 3.2 4.8 3.2s3.9-1.2 4.8-3.2c.2-.4-.1-.9-.6-.9H7.8Z"
      />
    </svg>
  )
}

export const reactions = [
  { id: "heart", label: "Love", Icon: HeartIcon },
  { id: "fire", label: "Fire", Icon: FireIcon },
  { id: "sparkle", label: "Inspiring", Icon: SparkleIcon },
  { id: "rocket", label: "Ship it", Icon: RocketIcon },
  { id: "smile", label: "Funny", Icon: SmileIcon },
] as const

export type ReactionId = (typeof reactions)[number]["id"]
export const reactionIds = reactions.map((r) => r.id) as ReactionId[]
