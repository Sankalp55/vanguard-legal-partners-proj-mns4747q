'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { HeroSpotlight } from '@/components/blocks/HeroSpotlight'
import { LogoCloud } from '@/components/blocks/LogoCloud'
import { TeamGrid } from '@/components/blocks/TeamGrid'
import { StatsCounter } from '@/components/blocks/StatsCounter'
import { ContactForm } from '@/components/blocks/ContactForm'
import { CTAGlass } from '@/components/blocks/CTAGlass'

import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'
import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { CardStack } from '@/components/ui/effects/CardStack'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

import { BackgroundLines } from '@/components/ui/backgrounds/BackgroundLines'
import { DottedGlowBackground } from '@/components/ui/backgrounds/DottedGlowBackground'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      {/* HERO (assigned) */}
      <section className="relative overflow-hidden">
        <HeroSpotlight
          headline="Chicago corporate law, built for decisive moments."
          subheadline="Vanguard Legal Partners advises boards, founders, and executives through M&A, restructuring, securities litigation, and white-collar defense—with disciplined strategy and courtroom-tested judgment."
          primaryCta={{ label: 'Request a confidential consultation', href: '/contact' }}
          secondaryCta={{ label: 'Explore practice areas', href: '/practice-areas' }}
        />

        {/* Hero split: image + highlights layer */}
        <div className="relative -mt-10 pb-20 md:pb-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 md:grid-cols-12 md:items-end">
            <motion.div {...fadeUp} className="md:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
                <div className="relative p-4 md:p-6">
                  <Image
                    src="/images/hero.png"
                    alt="Vanguard Legal Partners — Chicago corporate counsel"
                    width={1400}
                    height={900}
                    className="h-[320px] w-full rounded-xl object-cover md:h-[420px]"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="md:col-span-5">
              <div className="rounded-2xl border border-border bg-card/60 p-6 shadow-lg backdrop-blur">
                <p className="font-[family-name:var(--font-heading)] text-2xl leading-tight">
                  Senior-led matters. Crisp decisions. Defensible execution.
                </p>
                <p className="mt-3 text-lg text-muted-foreground">
                  We stay close to the facts and closer to the timeline—so leadership has clear options, clean documents,
                  and a strategy that holds.
                </p>

                <div className="mt-6 grid gap-3">
                  {[
                    'Senior-led matters (no handoffs)',
                    'Transaction + litigation fluency',
                    'Discreet, deadline-driven execution',
                  ].map((h) => (
                    <div
                      key={h}
                      className="group flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-xl"
                    >
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-accent" />
                      <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <MovingBorder duration={2600}>
                    <Link
                      href="/contact"
                      className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
                    >
                      Request consultation
                    </Link>
                  </MovingBorder>
                  <Link
                    href="/practice-areas"
                    className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-border bg-transparent px-6 py-3 text-foreground transition-all duration-300 hover:bg-muted/30"
                  >
                    Explore practice areas
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <LogoCloud
            headline="Trusted by corporate decision-makers."
            logos={[
              { name: 'Board-ready memos', imageUrl: '/images/office.png' },
              { name: 'Deal execution', imageUrl: '/images/meeting.png' },
              { name: 'Crisis response', imageUrl: '/images/handshake.png' },
              { name: 'Litigation defense', imageUrl: '/images/team-1.png' },
              { name: 'Regulatory coordination', imageUrl: '/images/team-2.png' },
            ]}
          />
        </motion.div>
      </section>

      {/* PRACTICE AREAS — Bento */}
      <section className="relative py-20 md:py-32 bg-muted/30">
        <DottedGlowBackground />
        <motion.div {...fadeUp} className="relative mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Practice Areas</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Focused capabilities for complex corporate risk.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A four-practice platform designed to move quickly, document precisely, and defend aggressively when
                needed.
              </p>

              <Link
                href="/practice-areas"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                See how we work
              </Link>
            </div>

            <div className="md:col-span-7">
              <BentoGrid className="mx-auto">
                <BentoGridItem
                  title="Mergers & Acquisitions"
                  description="Buy-side and sell-side deals, diligence triage, definitive agreements, closing mechanics, and post-close disputes prevention."
                  header={
                    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-border bg-card">
                      <Image
                        src="/images/team-3.png"
                        alt="M&A diligence and documentation"
                        width={900}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    </div>
                  }
                  className="hover:shadow-xl transition-all duration-300"
                />
                <BentoGridItem
                  title="Corporate Restructuring"
                  description="Out-of-court workouts, covenant strategy, stakeholder negotiations, and governance stabilization during distress."
                  header={
                    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-border bg-card">
                      <Image
                        src="/images/hero.png"
                        alt="Restructuring strategy and stakeholder alignment"
                        width={900}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    </div>
                  }
                  className="hover:shadow-xl transition-all duration-300"
                />
                <BentoGridItem
                  title="Securities Litigation"
                  description="Internal investigations support, disclosure risk analysis, motion practice, and defense strategy aligned with business realities."
                  header={
                    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-border bg-card">
                      <Image
                        src="/images/office.png"
                        alt="Securities litigation defense"
                        width={900}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    </div>
                  }
                  className="hover:shadow-xl transition-all duration-300"
                />
                <BentoGridItem
                  title="White-Collar Defense"
                  description="Pre-charge advocacy, subpoenas/CIDs, witness prep, and parallel proceedings management with strict confidentiality."
                  header={
                    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-border bg-card">
                      <Image
                        src="/images/meeting.png"
                        alt="White-collar defense and investigations"
                        width={900}
                        height={600}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                    </div>
                  }
                  className="hover:shadow-xl transition-all duration-300"
                />
              </BentoGrid>
            </div>
          </div>
        </motion.div>
      </section>

      {/* HOW WE WORK — StickyScrollReveal */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <p className="text-sm tracking-wide text-muted-foreground">Engagement model</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Structured intake. Controlled execution.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A repeatable process that keeps leadership aligned, decisions documented, and deadlines protected.
              </p>
            </div>
            <div className="md:col-span-8">
              <div className="rounded-2xl border border-border bg-card/50 p-4 shadow-lg backdrop-blur">
                <StickyScrollReveal
                  content={[
                    {
                      title: 'Assess',
                      description:
                        'Rapid fact intake, risk mapping, and decision points for leadership—then a clear path forward.',
                      content: (
                        <div className="relative overflow-hidden rounded-xl border border-border bg-background/30 p-4">
                          <Image
                            src="/images/handshake.png"
                            alt="Assessment and risk mapping"
                            width={1200}
                            height={800}
                            className="h-44 w-full rounded-lg object-cover"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Plan',
                      description:
                        'Strategy memo, sequencing, and communications guardrails designed for board and stakeholder scrutiny.',
                      content: (
                        <div className="relative overflow-hidden rounded-xl border border-border bg-background/30 p-4">
                          <Image
                            src="/images/team-1.png"
                            alt="Planning and documentation"
                            width={1200}
                            height={800}
                            className="h-44 w-full rounded-lg object-cover"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Execute',
                      description:
                        'Drafting, negotiation, filings, and closing mechanics—managed with disciplined timelines and clean redlines.',
                      content: (
                        <div className="relative overflow-hidden rounded-xl border border-border bg-background/30 p-4">
                          <Image
                            src="/images/team-2.png"
                            alt="Execution with disciplined drafting"
                            width={1200}
                            height={800}
                            className="h-44 w-full rounded-lg object-cover"
                          />
                        </div>
                      ),
                    },
                    {
                      title: 'Defend',
                      description:
                        'If disputes arise, we shift seamlessly into defense posture—tight narrative control and pragmatic resolution strategy.',
                      content: (
                        <div className="relative overflow-hidden rounded-xl border border-border bg-background/30 p-4">
                          <Image
                            src="/images/team-3.png"
                            alt="Defense strategy and motion practice"
                            width={1200}
                            height={800}
                            className="h-44 w-full rounded-lg object-cover"
                          />
                        </div>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ATTORNEYS */}
      <section className="relative py-20 md:py-32 bg-muted/30 overflow-hidden">
        <BackgroundLines />
        <motion.div {...fadeUp} className="relative mx-auto max-w-6xl px-6">
          <TeamGrid
            headline="Partner-forward representation."
            subheadline="A compact team built for senior attention, rapid analysis, and crisp communication to decision-makers."
            members={[
              {
                name: 'Evelyn Hart, J.D.',
                role: 'Managing Partner • M&A / Governance',
                bio: 'Advises middle-market and PE-backed companies on acquisitions, carve-outs, and board governance with a documentation-first approach.',
                imageUrl: '/images/team-1.png',
              },
              {
                name: 'Marcus Reed, J.D.',
                role: 'Partner • Restructuring',
                bio: 'Guides companies through distressed situations, lender negotiations, and restructuring plans designed to preserve enterprise value.',
                imageUrl: '/images/team-2.png',
              },
              {
                name: 'Priya Desai, J.D.',
                role: 'Partner • Securities Litigation',
                bio: 'Defends corporate clients in securities disputes and supports internal investigations with disciplined narrative control.',
                imageUrl: '/images/team-3.png',
              },
              {
                name: 'Daniel Cho, J.D.',
                role: 'Partner • White-Collar Defense',
                bio: 'Represents executives and organizations in high-stakes matters, coordinating parallel civil, regulatory, and criminal exposure.',
                imageUrl: '/images/hero.png',
              },
            ]}
          />

          <div className="mt-10 rounded-2xl border border-border bg-card/60 p-6 shadow-lg backdrop-blur">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-[family-name:var(--font-heading)] text-2xl">Meet the firm</p>
                <p className="mt-1 text-muted-foreground">
                  Background, principles, and how we structure partner-led engagements.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-border bg-background/30 px-8 py-3 transition-all duration-300 hover:bg-muted/30 hover:shadow-xl"
              >
                Learn more
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CASE RESULTS — StatsCounter */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Case results</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Outcomes that protect value and reputation.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Representative results (anonymized) illustrating our approach—strategic, precise, and business-aligned.
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                Prior results do not guarantee a similar outcome.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
                <StatsCounter
                  stats={[
                    { label: 'Deal value advised', value: 1.2, suffix: 'B+' },
                    { label: 'Restructuring runway extended', value: 18, suffix: '+ mo' },
                    { label: 'Matters resolved pre-trial', value: 70, suffix: '%+' },
                    { label: 'Response time', value: 24, suffix: ' hrs' },
                  ]}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS — CardStack effect */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Client perspective</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Trusted by executives when the margin for error is zero.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                What clients value most: clarity, speed, and calm leadership under pressure.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
                <CardStack
                  items={[
                    {
                      id: 1,
                      name: 'General Counsel',
                      designation: 'Manufacturing • Midwest',
                      content: (
                        <p className="text-lg text-muted-foreground">
                          “They translated complex risk into clear options for our board—and executed the deal documents
                          with zero drama.”
                        </p>
                      ),
                    },
                    {
                      id: 2,
                      name: 'CEO',
                      designation: 'Financial Services • Chicago',
                      content: (
                        <p className="text-lg text-muted-foreground">
                          “When we received a subpoena, they moved fast, controlled the narrative, and kept leadership
                          focused on operations.”
                        </p>
                      ),
                    },
                    {
                      id: 3,
                      name: 'CFO',
                      designation: 'Logistics • National',
                      content: (
                        <p className="text-lg text-muted-foreground">
                          “Their restructuring plan balanced lender realities with what we needed to keep the business
                          intact.”
                        </p>
                      ),
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* CONTACT — assigned ContactForm */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Confidential intake</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Confidential consultation—on your timeline.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Send a brief summary and we’ll respond promptly. No client relationship is formed by submitting this
                form.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { label: 'Phone', value: '(312) 555-0197', href: 'tel:+13125550197' },
                  { label: 'Email', value: 'intake@vanguardlegalpartners.com', href: 'mailto:intake@vanguardlegalpartners.com' },
                  { label: 'Office', value: 'Chicago, Illinois', href: '/contact' },
                ].map((d) => (
                  <Link
                    key={d.label}
                    href={d.href}
                    className="group block rounded-2xl border border-border bg-card p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20"
                  >
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">{d.label}</div>
                    <div className="mt-1 text-base text-foreground transition-colors group-hover:text-foreground">
                      {d.value}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card/60 p-6 shadow-lg backdrop-blur">
                <ContactForm
                  headline="Send a secure message"
                  subheadline="Please avoid sending highly sensitive personal information. Submitting this form does not create an attorney-client relationship."
                  contactInfo={[
                    { label: 'Response time', value: 'Typically within 1 business day' },
                    { label: 'Confidentiality', value: 'Strict intake protocols' },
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
            headline="Decisive counsel for high-stakes corporate moments."
            description="Start with a confidential intake. We’ll outline options, timelines, and a defensible plan for next steps."
            ctaLabel="Request consultation"
            ctaHref="/contact"
            secondaryCtaLabel="Explore practice areas"
            secondaryCtaHref="/practice-areas"
          />
        </motion.div>
      </section>
    </div>
  )
}
