'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { PricingTable } from '@/components/blocks/PricingTable'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { CTASparkles } from '@/components/blocks/CTASparkles'

import { AnimatedTooltip } from '@/components/ui/effects/AnimatedTooltip'
import { ContainerScroll } from '@/components/ui/effects/ContainerScroll'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

import { BackgroundGradient } from '@/components/ui/backgrounds/BackgroundGradient'

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function PricingPage() {
  return (
    <div className="bg-background">
      {/* HERO */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Pricing</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold leading-tight">
                Pricing designed for clarity, not surprises.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                We offer structured fee options for defined scopes, and transparent hourly arrangements for evolving
                matters.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <MovingBorder duration={3200}>
                  <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" asChild>
                    <Link href="/contact">Get a Fee Estimate</Link>
                  </Button>
                </MovingBorder>
                <Button variant="outline" size="lg" className="rounded-full px-8 hover:shadow-xl transition-all" asChild>
                  <Link href="/practice-areas">View Practice Areas</Link>
                </Button>
              </div>

              <div className="mt-10">
                <p className="text-sm text-muted-foreground">Partner access on every engagement</p>
                <div className="mt-4">
                  <AnimatedTooltip
                    items={[
                      { id: 1, name: 'Elena Marwick', designation: 'Managing Partner', image: '/images/team-1.png' },
                      { id: 2, name: 'Daniel Cho', designation: 'Partner, Restructuring', image: '/images/team-2.png' },
                      { id: 3, name: 'Priya Nandakumar', designation: 'Partner, Litigation', image: '/images/team-3.png' },
                      { id: 4, name: 'Marcus Hill', designation: 'Partner, Defense', image: '/images/team-1.png' },
                    ]}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-[380px] w-full">
                  <Image
                    src="/images/hero.png"
                    alt="Pricing clarity"
                    fill
                    className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
                <div className="p-6 border-t-2 border-border">
                  <p className="text-sm text-muted-foreground">
                    Transparent scope, defined reporting cadence, and clear change management.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTAINER SCROLL — engagement overview (advanced) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <ContainerScroll
            titleComponent={
              <div className="max-w-3xl">
                <p className="text-sm tracking-widest text-muted-foreground uppercase">Engagement Models</p>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                  Choose the right engagement model.
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Select a predictable option when scope is known, or an hourly model when flexibility is essential.
                </p>
              </div>
            }
          >
            <div className="relative w-full overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
              <BackgroundGradient />
              <div className="relative h-[420px] w-full">
                <Image
                  src="/images/office.png"
                  alt="Engagement model overview"
                  fill
                  className="object-cover opacity-80 hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <div className="p-6 border-t-2 border-border">
                <p className="text-sm text-muted-foreground">
                  We align scope to decision points: deliverables, cadence, and ownership—so internal stakeholders stay
                  aligned.
                </p>
              </div>
            </div>
          </ContainerScroll>
        </div>
      </motion.section>

      {/* PRICING TABLE */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <PricingTable
            headline="Structured fee options for defined scopes"
            subheadline="Final fees depend on scope and timeline. We’ll propose a clear plan before work begins."
            tiers={[
              {
                name: 'Transaction Sprint',
                price: 'From $18,000',
                period: 'structured',
                features: [
                  'Deal phase scoping (LOI → diligence → close)',
                  'Negotiation support with partner-led calls',
                  'Closing checklist + document coordination',
                  'Weekly status memo',
                ],
                ctaLabel: 'Start a Sprint',
                ctaHref: '/contact',
                highlighted: true,
              },
              {
                name: 'Restructuring Advisory',
                price: 'From $22,000',
                period: 'structured',
                features: [
                  'Stakeholder map + negotiation plan',
                  'Board materials + fiduciary documentation',
                  'Term sheet drafting and revisions',
                  'Privilege protocol setup',
                ],
                ctaLabel: 'Discuss Advisory',
                ctaHref: '/contact',
              },
              {
                name: 'Defense Readiness',
                price: 'From $28,000',
                period: 'structured',
                features: [
                  'Intake + preservation strategy',
                  'Interview plan + documentation',
                  'Regulator/agency response framework',
                  'Resolution posture and options',
                ],
                ctaLabel: 'Request Readiness Review',
                ctaHref: '/contact',
              },
            ]}
          />
        </div>
      </motion.section>

      {/* COMPARISON — TracingBeam wrap (advanced) */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <TracingBeam>
            <motion.div {...sectionAnim} className="grid gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">What’s included</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  A practical comparison of engagement models. Final fees depend on scope and timeline.
                </p>

                <div className="mt-8 relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                  <Image
                    src="/images/meeting.png"
                    alt="Included services"
                    fill
                    className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-muted-foreground">Category</div>
                    <div className="font-semibold">Structured Fees</div>
                    <div className="font-semibold">Hourly</div>

                    <div className="h-px col-span-3 bg-border my-2" />

                    {[
                      { label: 'Best for', a: 'Defined scope and deadlines', b: 'Evolving facts and open-ended matters' },
                      { label: 'Budget predictability', a: 'High', b: 'Medium' },
                      { label: 'Change management', a: 'Change order for scope shifts', b: 'Continuous adjustment' },
                      { label: 'Reporting cadence', a: 'Scheduled updates', b: 'As requested / weekly available' },
                    ].map((row) => (
                      <div key={row.label} className="contents">
                        <div className="text-muted-foreground">{row.label}</div>
                        <div className="rounded-xl border-2 border-border bg-muted/30 p-3 hover:-translate-y-0.5 transition-all duration-300">
                          {row.a}
                        </div>
                        <div className="rounded-xl border-2 border-border bg-muted/30 p-3 hover:-translate-y-0.5 transition-all duration-300">
                          {row.b}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" asChild>
                      <Link href="/contact">Contact Intake</Link>
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full px-8 hover:shadow-xl transition-all" asChild>
                      <Link href="/practice-areas">View Practice Areas</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </TracingBeam>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <TestimonialsAnimated
            headline="Clients value the clarity."
            subheadline="Feedback on communication, predictability, and partner availability."
            testimonials={[
              {
                quote: 'Their fee structure made it easy to align internally and move fast.',
                name: 'VP, Corporate Development',
                role: 'Industrial Services Company',
                company: 'Client',
                imageUrl: '/images/team-2.png',
              },
              {
                quote: 'No billing surprises—just clear scope and consistent updates.',
                name: 'Deputy General Counsel',
                role: 'Consumer Products Group',
                company: 'Client',
                imageUrl: '/images/team-1.png',
              },
              {
                quote: 'They communicated tradeoffs in plain language and executed decisively.',
                name: 'CFO',
                role: 'SaaS Company',
                company: 'Client',
                imageUrl: '/images/team-3.png',
              },
            ]}
          />
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <CTASparkles
            headline="Need a tailored estimate for your matter?"
            description="Share your timeline and objectives. We’ll propose a scope and engagement model that fits."
            ctaLabel="Contact Intake"
            ctaHref="/contact"
            secondaryCtaLabel="View Practice Areas"
            secondaryCtaHref="/practice-areas"
          />
        </div>
      </motion.section>
    </div>
  )
}
