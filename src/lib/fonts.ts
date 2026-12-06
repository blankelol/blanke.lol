import localFont from "next/font/local"

// Inter as the fallback for devices without Apple's system font (Windows, Android, Linux).
// Apple devices keep using San Francisco, so the site looks the same there as before.
export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
})
