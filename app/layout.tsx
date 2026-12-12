import type { Metadata, Viewport } from 'next'
import { Geist } from 'next/font/google'
import { Playfair_Display } from 'next/font/google'
import './globals.css'
import SakuraFalling from '@/components/SakuraFalling'
import { LanguageProvider } from '@/components/LanguageProvider'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import LandingVideo from '@/components/LandingVideo'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Kagenoir Jewelery',
  description: 'Luxury bracelets and handmade jewelry pieces',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geist.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#090d13] flex flex-col text-stone-100 relative" style={{ fontFamily: 'var(--font-geist), system-ui, sans-serif' }}>
        <LanguageProvider>
          <SakuraFalling />
          <LandingVideo />
          <LanguageSwitcher />
          <div className="relative z-10 flex min-h-screen flex-col bg-transparent">
            <main className="flex-1">{children}</main>
            <footer
              className="relative z-10 mt-0 border-t border-stone-300 bg-[#f7f5ef] py-6 text-center text-xs text-stone-700"
              style={{
                backgroundColor: '#f7f5ef',
                color: '#44403c',
                borderTopColor: '#d6d3d1',
              }}
            >
              © 2026 Kagenoir Jewelry
            </footer>
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
