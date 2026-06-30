import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Blessed Hands, LLC — Original Fiber Art & Custom Quilts",
  description:
    "Unique, culturally inspired fiber art, quilts, and custom designs by artist Janette Holland. Nationally exhibited, handcrafted with love in Virginia.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FAF2E8]">{children}</body>
    </html>
  )
}
