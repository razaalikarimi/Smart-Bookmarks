import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
})

export const metadata = {
  title: "Smart Bookmarks - Save & Organize Your Favorite Websites",
  description: "Modern bookmark manager with real-time sync, secure authentication, and cloud storage. Built with Next.js and Supabase.",
  keywords: ["bookmarks", "bookmark manager", "save links", "organize bookmarks"],
  authors: [{ name: "Smart Bookmarks" }],
  openGraph: {
    title: "Smart Bookmarks",
    description: "Save, organize, and access your bookmarks anywhere",
    type: "website",
  },
}

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  )
}
