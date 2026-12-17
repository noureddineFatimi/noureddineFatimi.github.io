import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { THEME_KEY } from '@/lib/theme'
import './globals.css'

export const metadata: Metadata = {
  title: 'Noureddine El Fatimi | Software Engineer & AI Specialist',
  description: 'Portfolio of Noureddine El Fatimi - Software Engineer specializing in AI agents, Spring Boot, React, and cloud architecture. Based in Casablanca, Morocco.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/favicoo.png'
      },
     
    ]
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        {/* Apply the saved override before the first paint. CSS handles automatic mode. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem('${THEME_KEY}')
            if (theme === 'light' || theme === 'dark') document.documentElement.classList.add(theme)
          } catch {}
        ` }} />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
