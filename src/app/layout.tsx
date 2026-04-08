import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import NoiseOverlay from '@/components/layout/NoiseOverlay'

export const metadata: Metadata = {
  title: 'PURPLE WAIFUVERSE // THE WIRED',
  description: 'A curated adult anime experience. 18+ only.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-void text-pale font-mono">
        <NoiseOverlay />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
