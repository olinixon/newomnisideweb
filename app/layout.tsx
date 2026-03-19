import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Omniside AI — AI-Powered Lead Reactivation for Trade Businesses",
  description:
    "We rebook your past customers using AI voice calls and email outreach. Commission only — you pay per booked job. Serving NZ & AU trade businesses.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
