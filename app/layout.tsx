import './globals.css'
import type { Metadata } from 'next'
import { Merriweather, Open_Sans } from 'next/font/google'
import { NavbarFloating } from '@/components/blocks/NavbarFloating'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const bodyFont = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const headingFont = Merriweather({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['300', '400', '700', '900'],
})

export const metadata: Metadata = {
  title: 'Vanguard Legal Partners | Corporate Law Firm in Chicago',
  description:
    'Vanguard Legal Partners is a Chicago corporate law firm handling mergers & acquisitions, corporate restructuring, securities litigation, and white-collar defense. Partner-led, confidential, and decisive counsel.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${bodyFont.className} ${headingFont.variable} bg-background text-foreground antialiased`}>
        <NavbarFloating
          logo="Vanguard Legal Partners"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Practice Areas', href: '/practice-areas' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Consultation"
          ctaHref="/contact"
        />
        <main className="min-h-[60vh]">{children}</main>
        <FooterMultiColumn
          brand="Vanguard Legal Partners"
          description="Corporate counsel with courtroom-ready precision. Partner-led matters across M&A, restructuring, securities litigation, and white-collar defense."
          columns={[
            {
              title: 'Vanguard Legal Partners',
              links: [
                { label: 'Practice Areas', href: '/practice-areas' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'About', href: '/about' },
              ],
            },
            {
              title: 'Contact',
              links: [
                { label: '(312) 555-0197', href: 'tel:+13125550197' },
                { label: 'intake@vanguardlegalpartners.com', href: 'mailto:intake@vanguardlegalpartners.com' },
                { label: 'Chicago, IL', href: '/contact' },
              ],
            },
            {
              title: 'Legal',
              links: [{ label: 'Privacy', href: '/privacy' }],
            },
          ]}
          copyright="© 2026 Vanguard Legal Partners. Attorney Advertising. This site is for informational purposes only and does not constitute legal advice."
        />
      </body>
    </html>
  )
}
