import './globals.css'
import type { Metadata } from 'next'
import { Merriweather, Open_Sans } from 'next/font/google'
import { NavbarReveal } from '@/components/blocks/NavbarReveal'
import { FooterMultiColumn } from '@/components/blocks/FooterMultiColumn'

const bodyFont = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const headingFont = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-heading',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vanguard Legal Partners | Corporate Law Firm in Chicago',
  description:
    'Vanguard Legal Partners is a Chicago corporate law firm advising on mergers & acquisitions, corporate restructuring, securities litigation, and white-collar defense. Partner-led, discreet, and board-ready.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className={`${bodyFont.className} bg-background text-foreground antialiased`}>
        <NavbarReveal
          logo="Vanguard Legal Partners"
          navItems={[
            { label: 'Home', href: '/' },
            { label: 'Practice Areas', href: '/practice-areas' },
            { label: 'Pricing', href: '/pricing' },
            { label: 'About', href: '/about' },
            { label: 'Contact', href: '/contact' },
          ]}
          ctaLabel="Request Consultation"
          ctaHref="/contact"
        />
        <main>{children}</main>
        <FooterMultiColumn
          brand="Vanguard Legal Partners"
          description="Corporate counsel built for high-stakes decisions. Partner-led execution, board-ready communication, and disciplined risk management."
          columns={[
            {
              title: 'Vanguard Legal Partners',
              links: [
                { label: '200 W Madison St, Suite 2100, Chicago, IL 60606', href: '/contact' },
                { label: '(312) 555-0148', href: 'tel:+13125550148' },
                { label: 'intake@vanguardlegalpartners.com', href: 'mailto:intake@vanguardlegalpartners.com' },
              ],
            },
            {
              title: 'Practice Areas',
              links: [
                { label: 'Mergers & Acquisitions', href: '/practice-areas#ma' },
                { label: 'Corporate Restructuring', href: '/practice-areas#restructuring' },
                { label: 'Securities Litigation', href: '/practice-areas' },
                { label: 'White-Collar Defense', href: '/practice-areas' },
              ],
            },
            {
              title: 'Firm',
              links: [
                { label: 'About', href: '/about' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Contact', href: '/contact' },
              ],
            },
          ]}
          copyright="© 2026 Vanguard Legal Partners. Attorney advertising. This website is for informational purposes only and does not constitute legal advice. Submitting an inquiry does not create an attorney-client relationship. Prior results do not guarantee a similar outcome."
        />
      </body>
    </html>
  )
}
