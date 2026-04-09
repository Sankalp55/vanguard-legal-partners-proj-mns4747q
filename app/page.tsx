'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { HeroLamp } from '@/components/blocks/HeroLamp'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { TestimonialsAnimated } from '@/components/blocks/TestimonialsAnimated'
import { ContactForm } from '@/components/blocks/ContactForm'
import { CTASparkles } from '@/components/blocks/CTASparkles'

import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { CardStack } from '@/components/ui/effects/CardStack'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

import { BackgroundLines } from '@/components/ui/backgrounds/BackgroundLines'
import { GridBackground } from '@/components/ui/backgrounds/GridBackground'

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function HomePage() {
  return (
    <div className="bg-background">
      {/* HERO (required first) */}
      <section className="relative">
        <HeroLamp
          headline="Authoritative corporate counsel for complex transactions and disputes."
          highlightText="high-stakes decisions"
          subheadline="Vanguard Legal Partners advises Chicago-based leaders and national enterprises on M&A, restructuring, securities litigation, and white-collar defense—grounded in rigor, speed, and discretion."
          primaryCta={{ label: 'Request a Consultation', href: '/contact' }}
          secondaryCta={{ label: 'Explore Practice Areas', href: '/practice-areas' }}
        />
      </section>

      {/* SOCIAL PROOF */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
            <LogoCloud
              headline="Trusted counsel for complex corporate moments"
              logos={[
                { name: 'Public Company Advisory', imageUrl: '/images/hero.png' },
                { name: 'Middle-Market M&A', imageUrl: '/images/office.png' },
                { name: 'Financial Services', imageUrl: '/images/meeting.png' },
                { name: 'Healthcare + Life Sciences', imageUrl: '/images/handshake.png' },
                { name: 'Industrial + Manufacturing', imageUrl: '/images/team-1.png' },
                { name: 'Technology', imageUrl: '/images/team-2.png' },
              ]}
            />
          </div>
        </div>
      </motion.section>

      {/* PRACTICE AREAS — Bento (advanced effect) */}
      <motion.section {...sectionAnim} className="relative py-16 md:py-24">
        <GridBackground />
        <div className="container mx-auto px-4 relative">
          <div className="flex items-end justify-between gap-8 flex-col lg:flex-row">
            <div className="max-w-2xl">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Practice Areas</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Practice areas built for boardroom pressure.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A focused portfolio of corporate matters where precision, leverage, and timing define outcomes.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <MovingBorder duration={3200}>
                <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" asChild>
                  <Link href="/practice-areas">View all practice areas</Link>
                </Button>
              </MovingBorder>
            </div>
          </div>

          <div className="mt-10">
            <BentoGrid className="mx-auto">
              <BentoGridItem
                title="Mergers & Acquisitions"
                description="Buy-side and sell-side deals, diligence, negotiation strategy, and closing execution for middle-market through enterprise transactions."
                header={
                  <div className="relative h-44 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                    <Image
                      src="/images/team-3.png"
                      alt="M&A diligence and negotiation"
                      fill
                      className="object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                }
                className="hover:-translate-y-1 transition-all duration-300"
              />
              <BentoGridItem
                title="Corporate Restructuring"
                description="Workouts, creditor negotiations, governance stabilization, and operational restructuring aligned with litigation risk."
                header={
                  <div className="relative h-44 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                    <Image
                      src="/images/hero.png"
                      alt="Restructuring and governance"
                      fill
                      className="object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                }
                className="hover:-translate-y-1 transition-all duration-300"
              />
              <BentoGridItem
                title="Securities Litigation"
                description="Defense for issuers, officers, and boards in high-exposure disputes, investigations, and shareholder actions."
                header={
                  <div className="relative h-44 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                    <Image
                      src="/images/office.png"
                      alt="Securities litigation defense"
                      fill
                      className="object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                }
                className="hover:-translate-y-1 transition-all duration-300"
              />
              <BentoGridItem
                title="White-Collar Defense"
                description="Internal investigations, enforcement response, and trial-ready defense—built around confidentiality and control."
                header={
                  <div className="relative h-44 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                    <Image
                      src="/images/meeting.png"
                      alt="White-collar defense and investigations"
                      fill
                      className="object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                }
                className="hover:-translate-y-1 transition-all duration-300"
              />
            </BentoGrid>
          </div>
        </div>
      </motion.section>

      {/* STICKY REVEAL — How we work (advanced effect) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Engagement Model</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Senior-led representation—no handoffs.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A partner-forward model with disciplined communication and clear accountability from day one.
              </p>

              <div className="mt-8 rounded-xl border-2 border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                    <Image
                      src="/images/handshake.png"
                      alt="Vanguard Legal Partners"
                      fill
                      className="object-cover opacity-90"
                    />
                  </div>
                  <div>
                    <p className="font-semibold">Board-ready updates</p>
                    <p className="mt-1 text-muted-foreground">
                      Clear risk framing, decision points, and next-step options—written for executives and directors.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border-2 border-border bg-card p-2 shadow-sm hover:shadow-xl transition-all duration-300">
                <StickyScrollReveal
                  content={[
                    {
                      title: 'Assess',
                      description:
                        'We map objectives, counterparties, timeline, and risk constraints—then define decision points and escalation triggers.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/team-1.png"
                            alt="Assess and risk map"
                            fill
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Execute',
                      description:
                        'We run negotiations, diligence, and filings with a partner-led workflow and tight communications that match deal cadence.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/team-2.png"
                            alt="Execute negotiations and diligence"
                            fill
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Defend',
                      description:
                        'We preserve privilege, build the record, and position for resolution—without losing business momentum.',
                      content: (
                        <div className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                          <Image
                            src="/images/team-3.png"
                            alt="Defend and position for resolution"
                            fill
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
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

      {/* TEAM */}
      <motion.section {...sectionAnim} id="attorneys" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <TeamGrid
            headline="Senior-led representation—no handoffs."
            subheadline="A partner-forward model with disciplined communication and clear accountability from day one."
            members={[
              {
                name: 'Elena Marwick',
                role: 'Managing Partner • M&A + Governance',
                bio: 'Leads complex acquisitions and board advisory work with a negotiation-first approach and transaction discipline.',
                imageUrl: '/images/team-1.png',
              },
              {
                name: 'Daniel Cho',
                role: 'Partner • Restructuring',
                bio: 'Advises companies and stakeholders through workouts, creditor strategy, and operational resets under pressure.',
                imageUrl: '/images/team-2.png',
              },
              {
                name: 'Priya Nandakumar',
                role: 'Partner • Securities Litigation',
                bio: 'Defends issuers and executives in securities disputes and investigations with a trial-tested posture.',
                imageUrl: '/images/team-3.png',
              },
              {
                name: 'Marcus Hill',
                role: 'Partner • White-Collar Defense',
                bio: 'Handles internal investigations and enforcement response with a focus on discretion, speed, and risk containment.',
                imageUrl: '/images/team-1.png',
              },
            ]}
          />
        </div>
      </motion.section>

      {/* RESULTS / STATS */}
      <motion.section {...sectionAnim} className="relative py-16 md:py-24 bg-muted/30">
        <BackgroundLines />
        <div className="container mx-auto px-4 relative">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Case Results</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Results that protect value.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Representative outcomes across transactions, disputes, and investigations. Past results do not guarantee
                future outcomes.
              </p>
              <div className="mt-7">
                <Button variant="outline" size="lg" className="rounded-full px-8 hover:shadow-xl transition-all" asChild>
                  <Link href="/contact">Discuss your matter</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                <StatsCounter
                  stats={[
                    { label: 'Deal Value Advised', value: '$2.4B+' },
                    { label: 'Matters Resolved Pre-Trial', value: '78%' },
                    { label: 'Average Response Time', value: '< 24', suffix: ' hrs' },
                    { label: 'Industries Covered', value: '12+' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* TESTIMONIALS + CardStack (advanced effect) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <TestimonialsAnimated
                headline="Trusted when the stakes are highest."
                subheadline="Selected feedback from executives and in-house counsel."
                testimonials={[
                  {
                    quote:
                      'Vanguard brought calm structure to an aggressive timeline. Their diligence and negotiation strategy protected value at every turn.',
                    name: 'General Counsel',
                    role: 'Mid-Market Manufacturing Group',
                    company: 'Client',
                    imageUrl: '/images/team-2.png',
                  },
                  {
                    quote:
                      'Clear advice, fast escalation, and no surprises. They understood our risk profile and executed with discipline.',
                    name: 'Chief Executive Officer',
                    role: 'Financial Services Firm',
                    company: 'Client',
                    imageUrl: '/images/team-1.png',
                  },
                  {
                    quote:
                      'In a sensitive investigation, they handled communications and strategy with exceptional discretion and control.',
                    name: 'Chief Compliance Officer',
                    role: 'Healthcare Technology Company',
                    company: 'Client',
                    imageUrl: '/images/team-3.png',
                  },
                ]}
              />
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                <p className="text-sm tracking-widest text-muted-foreground uppercase">What clients feel</p>
                <h3 className="mt-3 font-[family-name:var(--font-heading)] text-2xl font-bold">
                  Calm, clarity, and control.
                </h3>
                <p className="mt-3 text-lg text-muted-foreground">
                  In high-exposure matters, the difference is often process: escalation paths, decision points, and
                  documentation discipline.
                </p>

                <div className="mt-8">
                  <CardStack
                    items={[
                      {
                        id: 1,
                        name: 'Deputy General Counsel',
                        designation: 'Consumer Products Group',
                        content: (
                          <div className="space-y-3">
                            <p className="text-sm text-muted-foreground">
                              “No surprises. Their updates were board-ready and their drafting was built for scrutiny.”
                            </p>
                            <div className="h-px w-full bg-border" />
                            <p className="text-sm">Communication discipline</p>
                          </div>
                        ),
                      },
                      {
                        id: 2,
                        name: 'VP, Corporate Development',
                        designation: 'Industrial Services Company',
                        content: (
                          <div className="space-y-3">
                            <p className="text-sm text-muted-foreground">
                              “They protected leverage in negotiation and kept the closing moving without shortcuts.”
                            </p>
                            <div className="h-px w-full bg-border" />
                            <p className="text-sm">Deal execution</p>
                          </div>
                        ),
                      },
                      {
                        id: 3,
                        name: 'Chief Compliance Officer',
                        designation: 'Healthcare Technology Company',
                        content: (
                          <div className="space-y-3">
                            <p className="text-sm text-muted-foreground">
                              “Discreet, fast, and structured—exactly what we needed for a sensitive investigation.”
                            </p>
                            <div className="h-px w-full bg-border" />
                            <p className="text-sm">Investigation control</p>
                          </div>
                        ),
                      },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT (must-have) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Confidential Intake</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                Schedule a confidential consultation.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Tell us what’s happening. We’ll respond promptly with next-step options and a clear plan.
              </p>

              <div className="mt-8 rounded-xl border-2 border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-52 w-full overflow-hidden rounded-xl border-2 border-border bg-muted/30">
                  <Image
                    src="/images/hero.png"
                    alt="Chicago office"
                    fill
                    className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                <div className="mt-5 space-y-2 text-sm text-muted-foreground">
                  <p>
                    <span className="text-foreground font-semibold">Email:</span> intake@vanguardlegalpartners.com
                  </p>
                  <p>
                    <span className="text-foreground font-semibold">Phone:</span> (312) 555-0148
                  </p>
                  <p>
                    <span className="text-foreground font-semibold">Address:</span> 200 W Madison St, Suite 2100,
                    Chicago, IL 60606
                  </p>
                  <p>
                    <span className="text-foreground font-semibold">Hours:</span> Mon–Fri • 8:30am–6:00pm CT
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
                <ContactForm
                  headline="Request Consultation"
                  subheadline="Submitting this form does not create an attorney-client relationship."
                  contactInfo={[
                    { label: 'Email', value: 'intake@vanguardlegalpartners.com' },
                    { label: 'Phone', value: '(312) 555-0148' },
                    { label: 'Office', value: '200 W Madison St, Suite 2100' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* END CTA (required CTA component) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <CTASparkles
            headline="Move forward with counsel built for complex corporate moments."
            description="Partner-led execution, disciplined communication, and a defensible record—designed for leaders making consequential decisions."
            ctaLabel="Request Consultation"
            ctaHref="/contact"
            secondaryCtaLabel="View Practice Areas"
            secondaryCtaHref="/practice-areas"
          />
        </div>
      </motion.section>
    </div>
  )
}
