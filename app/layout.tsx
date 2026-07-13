import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "First Embers | Stories People Remember",

  description:
    "First Embers is a Mumbai-based production house creating brand films, documentaries, commercials and founder stories that build trust and leave lasting impressions.",

  metadataBase: new URL("https://firstembers.in"),

  openGraph: {
    title: "First Embers | Stories People Remember",
    description: "Stories People Remember.",
    url: "https://firstembers.in",
    siteName: "First Embers",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "First Embers",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "First Embers | Stories People Remember",
    description: "Stories People Remember.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
