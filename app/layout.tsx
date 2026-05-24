import type { Metadata } from 'next'
import { Geist_Mono, Host_Grotesk, Hanken_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SmoothScroll } from '@/components/smooth-scroll'
import './globals.css'

const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], weight: "700", variable: "--font-heading" });
const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], weight: "400", variable: "--font-sans" });

export const metadata: Metadata = {
  title: 'Scalefy - Scale Your Ecommerce Business',
  description: 'Growth agency helping ecommerce businesses scale faster. Strategic consulting, optimization, and growth strategies.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${hostGrotesk.variable} ${hankenGrotesk.variable} ${_geistMono.variable}`}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
