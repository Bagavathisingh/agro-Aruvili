import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Vector } from '@/components/vectorline/vector'
export const metadata: Metadata = {
  title: 'Aruvili',
  description: 'Created By Arvili Org',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <link rel="icon" href="/logo.jpg" />
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} bg-transparent sticky`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
