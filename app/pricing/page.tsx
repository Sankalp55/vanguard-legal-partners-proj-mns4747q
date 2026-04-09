'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { PricingTable } from '@/components/blocks/PricingTable'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { CTAGlass } from '@/components/blocks/CTAGlass'

import { Tabs as AnimatedTabs } from '@/components/ui/effects/AnimatedTabs'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { InfiniteMovingCards } from '@/components/ui/effects/InfiniteMovingCards'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function PricingPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-sm tracking-wide text-muted-foreground">Pricing</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-[1.02]">
                Transparent fee structures for corporate leadership.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                Choose predictability where possible and flexibility where necessary—without sacrificing senior
                attention.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  Request an engagement estimate
                </Link>
                <Link
                  href="#packages"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-8 py-3 transition-all duration-300 hover:bg-muted/30"
                >
                  View typical scopes
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
                <div className="relative p-4 md:p-6">
                  <Image
                    src="/images/hero.png"
                    alt="Fee structures and engagement scopes"
                    width={1400}
                    height={900}
                    className="h-[360px] w-full rounded-xl object-cover md:h-[460px]"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Packages (PricingTable) */}
      <section id="packages" className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <PricingTable
            headline="Packages for defined scopes."
            subheadline="Fixed-fee options for common corporate needs. Custom scopes available."
            tiers={[
              {
                name: 'Diligence Sprint',
                price: '$7,500',
                period: 'fixed',
                features: ['Red-flag memo within 5 business days', 'Issue tracker + remediation notes', '30-minute partner debrief'],
                ctaLabel: 'Start Diligence Sprint',
                ctaHref: '/contact',
              },
              {
                name: 'Governance Guardrails',
                price: '$12,000',
                period: 'fixed',
                highlighted: true,
                features: ['Policy + minutes templates', 'Disclosure and approval workflow', 'Quarterly check-in (60 minutes)'],
                ctaLabel: 'Request Governance Guardrails',
                ctaHref: '/contact',
              },
              {
                name: 'Response Readiness',
                price: '$18,000',
                period: 'fixed',
                features: ['Preservation + privilege protocol', 'Initial response strategy memo', 'Witness prep plan (up to 2 interviews)'],
                ctaLabel: 'Discuss Response Readiness',
                ctaHref: '/contact',
              },
            ]}
          />

          <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-lg">
            <p className="text-sm text-muted-foreground">
              Fees vary by complexity and urgency. Fixed-fee packages apply to defined scopes; out-of-scope work is
              quoted separately.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Comparison (AnimatedTabs + TracingBeam) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Comparison</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                What’s included by engagement type.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A clear view of deliverables, cadence, and senior involvement.
              </p>
              <div className="mt-8 rounded-2xl border border-border bg-card p-5 shadow-lg">
                <Image
                  src="/images/office.png"
                  alt="Board-ready deliverables"
                  width={1200}
                  height={800}
                  className="h-44 w-full rounded-xl object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card/60 p-4 shadow-lg backdrop-blur">
                <TracingBeam>
                  <AnimatedTabs
                    tabs={[
                      {
                        title: 'Fixed-fee package',
                        value: 'fixed',
                        content: (
                          <div className="rounded-2xl border border-border bg-background/30 p-6">
                            <ul className="grid gap-3 text-muted-foreground">
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Partner-led strategy: Included
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Defined deliverables: Yes
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Predictable budget: High
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Best for: Discrete projects
                              </li>
                            </ul>
                          </div>
                        ),
                      },
                      {
                        title: 'Hourly',
                        value: 'hourly',
                        content: (
                          <div className="rounded-2xl border border-border bg-background/30 p-6">
                            <ul className="grid gap-3 text-muted-foreground">
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Partner-led strategy: Included
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Defined deliverables: As requested
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Predictable budget: Medium
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Best for: Complex / unknown scope
                              </li>
                            </ul>
                          </div>
                        ),
                      },
                      {
                        title: 'Monthly retainer',
                        value: 'retainer',
                        content: (
                          <div className="rounded-2xl border border-border bg-background/30 p-6">
                            <ul className="grid gap-3 text-muted-foreground">
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Partner-led strategy: Included
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Defined deliverables: Yes (by plan)
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Predictable budget: High
                              </li>
                              <li className="rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20">
                                Best for: Ongoing counsel
                              </li>
                            </ul>
                          </div>
                        ),
                      },
                    ]}
                  />
                </TracingBeam>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trust (LogoCloud) */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <LogoCloud
            headline="Built for corporate decision-makers."
            logos={[
              { name: 'Board-ready memos', imageUrl: '/images/meeting.png' },
              { name: 'Deal execution', imageUrl: '/images/handshake.png' },
              { name: 'Crisis response', imageUrl: '/images/team-1.png' },
              { name: 'Litigation defense', imageUrl: '/images/team-2.png' },
              { name: 'Regulatory coordination', imageUrl: '/images/team-3.png' },
            ]}
          />
        </motion.div>
      </section>

      {/* Testimonials (InfiniteMovingCards) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Client feedback</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Predictable process. Clear communication.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Clients choose Vanguard for structured execution and senior accountability.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
                <InfiniteMovingCards
                  direction="left"
                  speed="normal"
                  items={[
                    {
                      quote: 'The fee structure matched the scope, and the deliverables were board-ready without revisions.',
                      name: 'COO',
                      title: 'Healthcare Services',
                    },
                    {
                      quote: 'They were candid about tradeoffs and kept us moving—no surprises.',
                      name: 'Founder',
                      title: 'B2B SaaS',
                    },
                    {
                      quote: 'We felt protected and informed at every step of the response.',
                      name: 'General Counsel',
                      title: 'Consumer Products',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CTA (assigned) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <CTAGlass
            headline="Need a tailored scope?"
            description="Send a short summary and we’ll propose a plan, timeline, and fee approach."
            ctaLabel="Get a proposal"
            ctaHref="/contact"
            secondaryCtaLabel="Review practice areas"
            secondaryCtaHref="/practice-areas"
          />
        </motion.div>
      </section>
    </div>
  )
}
