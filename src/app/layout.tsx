import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono, Outfit } from "next/font/google"
import "./globals.css"

/* ------------------------------------------------------------------ */
/*  Fonts                                                               */
/* ------------------------------------------------------------------ */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
})

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
})

/* ------------------------------------------------------------------ */
/*  Global metadata                                                     */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  title: {
    default:  "Gnosis — Illuminate Your Knowledge",
    template: "%s | Gnosis",
  },
  description:
    "Gnosis is an intelligent AI assistant built to help you think deeper, learn faster, and create with confidence.",
  keywords: ["AI assistant", "knowledge", "Gnosis", "artificial intelligence"],
  authors:  [{ name: "Gnosis" }],
  creator:  "Gnosis",
  metadataBase: new URL("https://gnosis.ai"),
  openGraph: {
    type:     "website",
    locale:   "en_US",
    siteName: "Gnosis",
    title:    "Gnosis — Illuminate Your Knowledge",
    description:
      "An intelligent AI assistant built to help you think deeper, learn faster, and create with confidence.",
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Gnosis — Illuminate Your Knowledge",
    description: "An intelligent AI assistant built to help you think deeper, learn faster, and create with confidence.",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor:  "#080812",
  colorScheme: "dark",
}

/* ------------------------------------------------------------------ */
/*  Root layout — HTML shell only, no shared navigation                */
/*  Navigation is injected per route-group:                            */
/*    (marketing)  →  Navbar + Footer                                  */
/*    chat         →  self-contained full-viewport UI                  */
/* ------------------------------------------------------------------ */

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} antialiased`}
        style={{ background: "var(--background)", color: "var(--foreground)" }}
      >
        {children}
      </body>
    </html>
  )
}
