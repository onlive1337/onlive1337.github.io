import type { Metadata } from "next"
import { Inter, Roboto_Flex } from "next/font/google"
import { ThemeProvider } from "@/components/ThemeProvider"
import { Background } from "@/components/Background"
import "./globals.css"
import React from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const robotoFlex = Roboto_Flex({
  subsets: ["latin"],
  variable: "--font-roboto-flex",
  axes: ["wdth", "GRAD", "opsz"],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://onswix.me'),
  title: {
    default: "onlive - Full Stack Developer",
    template: "%s | onlive",
  },
  description: "Personal portfolio website of Bobur Xamidov (onlive) — Full Stack Developer.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://onswix.me',
    siteName: 'onlive',
    title: "onlive - Full Stack Developer",
    description: "Personal portfolio website of Bobur Xamidov (onlive) — Full Stack Developer.",
    images: [
      {
        url: '/favicon.png',
        width: 512,
        height: 512,
        alt: 'onlive',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: "onlive - Full Stack Developer",
    description: "Personal portfolio website of Bobur Xamidov (onlive) — Full Stack Developer.",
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
      <body className={`${inter.variable} ${robotoFlex.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <Background />
          <div className="min-h-screen bg-md-background text-md-on-background">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
