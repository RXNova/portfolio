import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { person } from "@/data/site"
import "./globals.css"

const clash = localFont({
  src: [
    { path: "../fonts/ClashGrotesk-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/ClashGrotesk-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
})

export const metadata: Metadata = {
  title: person.name,
  description:
    "Pradeep Kancharla, software engineer in Berlin. Complex systems for telecom, petrochemicals, real estate and fintech; utility tools and mini games in his own time.",
}

export const viewport: Viewport = { themeColor: "#ffffff" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={clash.variable}>
      <body>
        {children}
      </body>
    </html>
  )
}
