'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { FeaturesCards3D } from '@/components/blocks/FeaturesCards3D'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTASparkles } from '@/components/blocks/CTASparkles'

import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

import { DottedGlowBackground } from '@/components/ui/backgrounds/DottedGlowBackground'

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function PracticeAreasPage() {
  return (
    <div className="bg-background">
      {/* HERO (custom, with image) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 relative">
        <DottedGlowBackground />
        <div className="container mx-auto px-4 relative">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Practice Areas</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold leading-tight">
                Focused corporate representation across transactions, restructuring, and enforcement risk.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                We concentrate on matters where a disciplined strategy and defensible documentation are non-negotiable.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <MovingBorder duration={3000}>
                  <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" asChild>
                    <Link href="/contact">Talk to an Attorney</Link>
                  </Button>
                </MovingBorder>
                <Button variant="outline" size="lg" className="rounded-full px-8 hover:shadow-xl transition-all" asChild>
                  <Link href="/pricing">View Pricing Options</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-[360px] w-full">
                  <Image
                    src="/images/hero.png"
                    alt="Corporate legal counsel"
                    fill
                    className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                    priority
                  />
                </div>
                <div className="p-6 border-t-2 border-border">
                  <p className="text-sm text-muted-foreground">
                    Board-ready counsel for negotiations, documentation, and defensible decision-making.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* HOW WE ENGAGE — Sticky reveal (advanced) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">How we engage</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A structured approach that matches the cadence of corporate decision-making—fast when needed, meticulous
                when it matters.
              </p>
              <div className="mt-7 rounded-xl border-2 border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <p className="text-sm text-muted-foreground">
                  Expect clear escalation paths, weekly status memos when appropriate, and drafting that anticipates
                  scrutiny from regulators, counterparties, and future litigants.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border-2 border-border bg-card p-2 shadow-sm hover:shadow-xl transition-all duration-300">
                <StickyScrollReveal
                  content={[
                    {
                      title: 'Assess',
                      description:
                        'We map objectives, counterparties, timeline, and risk constraints—then define decision points.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/office.png"
                            alt="Assess"
                            fill
                            className="object-cover hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Execute',
                      description:
                        'We run negotiations, diligence, and filings with a partner-led workflow and tight communications.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/meeting.png"
                            alt="Execute"
                            fill
                            className="object-cover hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Defend',
                      description:
                        'We preserve privilege, build the record, and position for resolution—without losing momentum.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/handshake.png"
                            alt="Defend"
                            fill
                            className="object-cover hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* M&A — TracingBeam wrap (advanced) */}
      <section id="ma" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <TracingBeam>
            <motion.div {...sectionAnim} className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-sm tracking-widest text-muted-foreground uppercase">Mergers & Acquisitions</p>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                  Deal counsel that protects leverage and keeps closings on track.
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We focus on the points that decide outcomes: diligence triage, negotiation posture, and documentation
                  discipline.
                </p>

                <div className="mt-8">
                  <FeaturesGrid
                    headline="M&A support"
                    subheadline="Practical, defensible execution across the deal lifecycle."
                    features={[
                      {
                        title: 'Buy-side and sell-side strategy',
                        description: 'Structure, valuation levers, and negotiation posture aligned to board priorities.',
                      },
                      {
                        title: 'Diligence and disclosure discipline',
                        description: 'Issue triage, red-flag escalation, and defensible disclosure frameworks.',
                      },
                      {
                        title: 'Definitive agreements',
                        description:
                          'Reps & warranties, indemnities, covenants, earnouts, and closing conditions built for enforcement.',
                      },
                      {
                        title: 'Post-close disputes',
                        description:
                          'Purchase price adjustments, earnout disputes, and claims handling with litigation readiness.',
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-[420px] w-full">
                    <Image
                      src="/images/team-1.png"
                      alt="M&A execution"
                      fill
                      className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 border-t-2 border-border">
                    <p className="text-sm text-muted-foreground">
                      Drafting and negotiation designed to hold up under scrutiny—counterparty, regulator, or court.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </TracingBeam>
        </div>
      </section>

      {/* RESTRUCTURING — 3D cards */}
      <motion.section {...sectionAnim} id="restructuring" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Corporate Restructuring</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Stabilize governance, preserve enterprise value, and negotiate from clarity.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We align stakeholder strategy with privilege protocols and documentation discipline—so decisions remain
                defensible as facts evolve.
              </p>

              <div className="mt-8 relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/team-2.png"
                  alt="Restructuring advisory"
                  fill
                  className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <FeaturesCards3D
                headline="Restructuring support"
                subheadline="A disciplined approach for complex stakeholders and tight timelines."
                features={[
                  {
                    title: 'Creditor and stakeholder negotiations',
                    description: 'Term sheets, forbearance, amendments, and cross-party alignment.',
                  },
                  {
                    title: 'Governance + fiduciary advisory',
                    description: 'Board guidance, documentation, and conflict management under stress.',
                  },
                  {
                    title: 'Operational restructuring support',
                    description: 'Contract review, vendor strategy, and risk-aware implementation planning.',
                  },
                  {
                    title: 'Litigation risk containment',
                    description: 'Privilege protocols and record-building for anticipated disputes.',
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* GALLERY — Parallax (advanced) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between gap-8 flex-col lg:flex-row">
            <div className="max-w-2xl">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Representative Work</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Documentation that anticipates scrutiny.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                From board materials to definitive agreements and investigation protocols, we build the record with the
                endgame in mind.
              </p>
            </div>
          </div>

          <div className="mt-10">
            <ParallaxScroll
              images={['/images/team-3.png', '/images/hero.png', '/images/office.png', '/images/meeting.png']}
            />
          </div>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
            <FAQAccordion
              headline="Common questions"
              subheadline="Straight answers to help you plan next steps."
              items={[
                {
                  question: 'Do you work with in-house counsel?',
                  answer:
                    'Yes. We integrate with in-house teams, providing partner-led execution and clear escalation paths.',
                },
                {
                  question: 'Can you support urgent matters on short notice?',
                  answer:
                    'We prioritize time-sensitive transactions and investigations with rapid intake and a defined communication cadence.',
                },
                {
                  question: 'Do you handle matters outside Illinois?',
                  answer:
                    'We frequently support multi-jurisdiction matters and coordinate with local counsel when required.',
                },
                {
                  question: 'How do you manage confidentiality?',
                  answer:
                    'We implement privilege protocols, limited distribution, and secure document handling from intake through resolution.',
                },
              ]}
            />
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <CTASparkles
            headline="Need counsel for a time-sensitive decision?"
            description="Share your timeline and objectives. We’ll respond promptly with next-step options and a clear plan."
            ctaLabel="Request Consultation"
            ctaHref="/contact"
            secondaryCtaLabel="View Pricing"
            secondaryCtaHref="/pricing"
          />
        </div>
      </motion.section>
    </div>
  )
}
