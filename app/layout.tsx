import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Henry Downloads — Sell Digital Products. Keep 100%.",
  description:
    "The simplest way to sell digital products online. Upload, share, get paid. No platform fees. Keep 100% of every sale.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
