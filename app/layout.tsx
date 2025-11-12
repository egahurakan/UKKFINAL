import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Kos Hunter - Temukan Kos Idamanmu",
  description: "Platform pencarian dan pemesanan kos terpercaya",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={`${poppins.variable} font-sans bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  )
}
