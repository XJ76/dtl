import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import CursorEffect from "@/components/cursor-effect"
import ScrollProgress from "@/components/scroll-progress"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "DTL International - Your Logistics Partner",
  description:
    "DTL International has been a trusted logistics partner since 2015, offering warehousing, freight forwarding, customs clearing, transport solutions, and more.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans`}>
        <ScrollProgress />
        <CursorEffect />
        {children}
      </body>
    </html>
  )
}
