'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { CTAGlass } from '@/components/blocks/CTAGlass'

import { StickyScroll as StickyScrollReveal } from '@/components/ui/effects/StickyScrollReveal'
import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { BackgroundGradient } from '@/components/ui/backgrounds/BackgroundGradient'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-sm tracking-wide text-muted-foreground">Contact</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-[1.02]">
                Talk to a partner—confidentially.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                For time-sensitive deals, investigations, or disputes, we’ll respond promptly and outline next steps.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#form"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  Send a message
                </Link>
                <Link
                  href="tel:+13125550197"
                  className="inline-flex items-center justify-center rounded-full border border-border bg-transparent px-8 py-3 transition-all duration-300 hover:bg-muted/30"
                >
                  Call (312) 555-0197
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
                <div className="relative p-4 md:p-6">
                  <Image
                    src="/images/hero.png"
                    alt="Confidential intake and consultation"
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

      {/* Form */}
      <section id="form" className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Secure intake form
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Please avoid sending sensitive personal information. Submitting this form does not create an
                attorney-client relationship.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  { label: 'Email', value: 'intake@vanguardlegalpartners.com', href: 'mailto:intake@vanguardlegalpartners.com' },
                  { label: 'Phone', value: '(312) 555-0197', href: 'tel:+13125550197' },
                  { label: 'Location', value: 'Chicago, IL', href: '/contact' },
                  { label: 'Hours', value: 'Mon–Fri, 8:30am–6:00pm CT', href: '/contact' },
                ].map((d) => (
                  <Link
                    key={d.label}
                    href={d.href}
                    className="group block rounded-2xl border border-border bg-card p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20"
                  >
                    <div className="text-xs uppercase tracking-wide text-muted-foreground">{d.label}</div>
                    <div className="mt-1 text-base text-foreground">{d.value}</div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card/60 p-6 shadow-lg backdrop-blur">
                <ContactForm
                  headline="Submit confidential request"
                  subheadline="We’ll reply promptly. For urgent matters, calling is often fastest."
                  contactInfo={[
                    { label: 'Conflicts', value: 'Conflict check required before details' },
                    { label: 'Privacy', value: 'Limit distribution to essential personnel' },
                  ]}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* What to expect — TracingBeam + StickyScroll */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Next steps</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                What happens after you reach out.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                A structured intake designed to protect confidentiality and move quickly.
              </p>

              <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-lg">
                <BackgroundGradient className="rounded-xl">
                  <div className="rounded-xl border border-border bg-background/30 p-4">
                    <Image
                      src="/images/office.png"
                      alt="Structured intake process"
                      width={1200}
                      height={800}
                      className="h-44 w-full rounded-lg object-cover"
                    />
                  </div>
                </BackgroundGradient>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="rounded-2xl border border-border bg-card/60 p-4 shadow-lg backdrop-blur">
                <TracingBeam>
                  <StickyScrollReveal
                    content={[
                      {
                        title: 'Initial review',
                        description: 'We confirm the practice area and urgency within one business day.',
                      },
                      {
                        title: 'Conflict check',
                        description: 'We run a conflict check before discussing details.',
                      },
                      {
                        title: 'Consultation',
                        description: 'A partner discusses goals, constraints, and immediate next steps.',
                      },
                      {
                        title: 'Engagement plan',
                        description: 'We propose scope, timeline, and fee structure aligned to the matter.',
                      },
                    ]}
                  />
                </TracingBeam>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-4xl px-6">
          <FAQAccordion
            headline="Contact FAQs"
            subheadline="Quick answers before you submit."
            items={[
              {
                question: 'Is the consultation free?',
                answer:
                  'We’ll confirm consultation terms after an initial intake. Some matters require a paid consult due to urgency or complexity.',
              },
              {
                question: 'Can you sign an NDA before we share details?',
                answer:
                  'Yes—when appropriate. We can coordinate an NDA after an initial high-level description and a conflict check.',
              },
              {
                question: 'Do you handle matters outside Illinois?',
                answer:
                  'We can support multi-state and federal matters, and coordinate with local counsel where required.',
              },
            ]}
          />
        </motion.div>
      </section>

      {/* CTA (assigned) */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <CTAGlass
            headline="Ready to move forward?"
            description="We’ll help you set a defensible strategy and execute it with discipline."
            ctaLabel="Start intake"
            ctaHref="#form"
            secondaryCtaLabel="View pricing options"
            secondaryCtaHref="/pricing"
          />
        </motion.div>
      </section>
    </div>
  )
}
