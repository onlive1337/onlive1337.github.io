import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Background } from "@/components/Background"
import { Navigation } from "@/components/layout/Navigation"
import "./globals.css"
import React from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const viewport: Viewport = {
  colorScheme: 'light dark',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://onswix.me'),
  title: {
    default: "onswix — Bobur Xamidov",
    template: "%s | onswix",
  },
  description: "Bobur Xamidov (onswix) — Full Stack Developer & Tech Support Engineer from Tashkent.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://onswix.me',
    siteName: 'onswix',
    title: "onswix — Bobur Xamidov",
    description: "Bobur Xamidov (onswix) — Full Stack Developer & Tech Support Engineer from Tashkent.",
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'onswix',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: "onswix — Bobur Xamidov",
    description: "Bobur Xamidov (onswix) — Full Stack Developer & Tech Support Engineer from Tashkent.",
    images: ['/favicon.png'],
  },
  icons: {
    icon: '/favicon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
        >
          <Background />
          <Navigation />
          <div className="relative z-10 min-h-screen text-fg">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
