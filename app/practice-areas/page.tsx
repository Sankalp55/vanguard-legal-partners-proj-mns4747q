'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGlass } from '@/components/blocks/CTAGlass'

import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function PracticeAreasPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Editorial hero (custom, with image) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-sm tracking-wide text-muted-foreground">Practice Areas</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-[1.02]">
                Corporate counsel across the full risk curve.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                From boardroom decisions to litigation defense, we integrate transaction discipline with dispute
                readiness.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  Schedule a consultation
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-8 py-3 transition-all duration-300 hover:bg-muted/30"
                >
                  How we work
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {['Chicago-based', 'Partner-led matters', 'Confidential by default'].map((m) => (
                  <div
                    key={m}
                    className="rounded-2xl border border-border bg-card p-4 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20"
                  >
                    <div className="text-sm text-muted-foreground">{m}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
                <div className="relative p-4 md:p-6">
                  <Image
                    src="/images/hero.png"
                    alt="Corporate counsel and dispute readiness"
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

      {/* How we engage — TracingBeam + Sticky reveal */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                How we engage—step by step.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A structured process that keeps stakeholders aligned and decisions documented.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card/60 p-4 shadow-lg backdrop-blur">
                <TracingBeam>
                  <StickyScrollReveal
                    content={[
                      {
                        title: 'Assess',
                        description: 'Rapid fact intake, risk mapping, and decision points for leadership.',
                        content: (
                          <div className="rounded-xl border border-border bg-background/30 p-4">
                            <Image
                              src="/images/office.png"
                              alt="Assess"
                              width={1200}
                              height={800}
                              className="h-44 w-full rounded-lg object-cover"
                            />
                          </div>
                        ),
                      },
                      {
                        title: 'Plan',
                        description: 'Strategy memo, sequencing, and communications guardrails.',
                        content: (
                          <div className="rounded-xl border border-border bg-background/30 p-4">
                            <Image
                              src="/images/meeting.png"
                              alt="Plan"
                              width={1200}
                              height={800}
                              className="h-44 w-full rounded-lg object-cover"
                            />
                          </div>
                        ),
                      },
                      {
                        title: 'Execute',
                        description: 'Drafting, negotiation, filings, and deadlines managed with precision.',
                        content: (
                          <div className="rounded-xl border border-border bg-background/30 p-4">
                            <Image
                              src="/images/handshake.png"
                              alt="Execute"
                              width={1200}
                              height={800}
                              className="h-44 w-full rounded-lg object-cover"
                            />
                          </div>
                        ),
                      },
                      {
                        title: 'Defend',
                        description: 'If disputes arise, we shift seamlessly into defense posture.',
                        content: (
                          <div className="rounded-xl border border-border bg-background/30 p-4">
                            <Image
                              src="/images/team-1.png"
                              alt="Defend"
                              width={1200}
                              height={800}
                              className="h-44 w-full rounded-lg object-cover"
                            />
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

      {/* M&A — Bento + split image */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Mergers & Acquisitions</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Deal leadership that anticipates post-close realities.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We build the record, structure the risk allocation, and keep the closing path clear—without losing sight
                of what happens after signatures.
              </p>
            </div>
            <div className="md:col-span-7">
              <BentoGrid className="mx-auto">
                {[
                  {
                    title: 'Diligence triage',
                    description: 'Materiality filters, red-flag memos, and executive-ready summaries.',
                    img: '/images/team-2.png',
                  },
                  {
                    title: 'Definitive agreements',
                    description: 'Reps, indemnities, earnouts, and closing conditions calibrated to risk.',
                    img: '/images/team-3.png',
                  },
                  {
                    title: 'Regulatory coordination',
                    description: 'Sequencing disclosures and approvals to keep timelines intact.',
                    img: '/images/hero.png',
                  },
                  {
                    title: 'Post-close protection',
                    description: 'Integration risk controls and dispute prevention playbooks.',
                    img: '/images/office.png',
                  },
                ].map((i) => (
                  <BentoGridItem
                    key={i.title}
                    title={i.title}
                    description={i.description}
                    header={
                      <div className="relative h-36 w-full overflow-hidden rounded-xl border border-border bg-card">
                        <Image
                          src={i.img}
                          alt={i.title}
                          width={900}
                          height={600}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                      </div>
                    }
                    className="transition-all duration-300 hover:shadow-xl"
                  />
                ))}
              </BentoGrid>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Restructuring — 3D cards (assigned section component) */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <FeaturesCards3D
            badge="Restructuring"
            headline="Corporate Restructuring"
            subheadline="Stabilize governance, extend runway, and negotiate from a position of clarity."
            features={[
              {
                title: 'Covenant and liquidity strategy',
                description: 'Scenario modeling support and lender communications discipline.',
              },
              {
                title: 'Stakeholder negotiations',
                description: 'Term sheets, standstills, and amendments designed for durability.',
              },
              {
                title: 'Board and fiduciary support',
                description: 'Governance documentation and decision hygiene throughout distress.',
              },
              {
                title: 'Contingency planning',
                description: 'Preparedness for escalation and parallel dispute risk.',
              },
            ]}
          />
        </motion.div>
      </section>

      {/* Litigation + White-collar — Bento + CTA */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Defense</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Securities Litigation &amp; White-Collar Defense
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Discreet response, tight narrative control, and business-aware defense strategy.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                Discuss a sensitive matter
              </Link>
            </div>

            <div className="md:col-span-7">
              <BentoGrid className="mx-auto">
                {[
                  {
                    title: 'Early case assessment',
                    description: 'Exposure analysis, preservation, and messaging guardrails.',
                    img: '/images/meeting.png',
                  },
                  {
                    title: 'Investigations support',
                    description: 'Interview plans, privilege protocols, and report structuring.',
                    img: '/images/handshake.png',
                  },
                  {
                    title: 'Motion practice & defense',
                    description: 'Targeted motions, discovery strategy, and settlement posture.',
                    img: '/images/team-1.png',
                  },
                  {
                    title: 'Parallel proceedings',
                    description: 'Civil, regulatory, and criminal coordination to reduce friction and risk.',
                    img: '/images/team-2.png',
                  },
                ].map((i) => (
                  <BentoGridItem
                    key={i.title}
                    title={i.title}
                    description={i.description}
                    header={
                      <div className="relative h-36 w-full overflow-hidden rounded-xl border border-border bg-card">
                        <Image
                          src={i.img}
                          alt={i.title}
                          width={900}
                          height={600}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                      </div>
                    }
                    className="transition-all duration-300 hover:shadow-xl"
                  />
                ))}
              </BentoGrid>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-4xl px-6">
          <FAQAccordion
            headline="Engagement FAQs"
            subheadline="Practical answers to common questions for corporate clients."
            items={[
              {
                question: 'Do you work with in-house counsel?',
                answer:
                  'Yes. We integrate with in-house teams, providing surge capacity, specialized expertise, and partner-level responsiveness.',
              },
              {
                question: 'Can you assist on urgent timelines?',
                answer:
                  'We’re built for time-sensitive matters. We’ll confirm availability quickly and establish a clear communication cadence.',
              },
              {
                question: 'How do you handle confidentiality?',
                answer:
                  'We use strict intake protocols and limit distribution to essential personnel. We can coordinate NDAs and privilege protocols as needed.',
              },
              {
                question: 'Do you offer fixed-fee arrangements?',
                answer:
                  'For defined scopes (e.g., diligence packages, certain motions, policy reviews), yes. We’ll propose options after an initial intake.',
              },
            ]}
          />
        </motion.div>
      </section>

      {/* CTA (assigned) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <CTAGlass
            headline="Need a partner-led team for a time-sensitive matter?"
            description="Start with a confidential intake. We’ll confirm availability, run a conflict check, and propose next steps."
            ctaLabel="Schedule consultation"
            ctaHref="/contact"
            secondaryCtaLabel="View pricing"
            secondaryCtaHref="/pricing"
          />
        </motion.div>
      </section>
    </div>
  )
}
