'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { CTAGlass } from '@/components/blocks/CTAGlass'

import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { BentoGrid, BentoGridItem } from '@/components/ui/effects/BentoGrid'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function PrivacyPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-sm tracking-wide text-muted-foreground">Privacy</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-5xl md:text-7xl leading-[1.02]">
                Privacy &amp; website terms.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                A plain-language overview of how Vanguard Legal Partners handles website data and inquiries.
              </p>

              <div className="mt-8">
                <MovingBorder duration={2400}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl"
                  >
                    Contact us
                  </Link>
                </MovingBorder>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10" />
                <div className="relative p-4 md:p-6">
                  <Image
                    src="/images/hero.png"
                    alt="Privacy and confidentiality"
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

      {/* Privacy principles — TracingBeam long-form */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <div className="md:col-span-4">
              <h2 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Privacy principles
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We collect only what we need to respond, and we limit access to intake information.
              </p>
            </div>

            <div className="md:col-span-8">
              <div className="rounded-2xl border border-border bg-card/60 p-6 shadow-lg backdrop-blur">
                <TracingBeam>
                  <div className="space-y-4">
                    {[
                      {
                        title: 'What we collect',
                        desc: 'Information you submit via forms (name, email, company, message) and basic analytics (if enabled) to improve site performance.',
                      },
                      {
                        title: 'How we use it',
                        desc: 'To respond to inquiries, perform conflict checks, and improve site experience. We do not sell personal information.',
                      },
                      {
                        title: 'Confidentiality note',
                        desc: 'Submitting a form does not create an attorney-client relationship. Avoid sending highly sensitive information until an engagement is confirmed.',
                      },
                      {
                        title: 'Retention',
                        desc: 'We retain inquiry information only as long as reasonably necessary for intake and recordkeeping purposes.',
                      },
                    ].map((i) => (
                      <div
                        key={i.title}
                        className="group rounded-2xl border border-border bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-primary/20"
                      >
                        <div className="font-[family-name:var(--font-heading)] text-2xl">{i.title}</div>
                        <p className="mt-2 text-lg text-muted-foreground">{i.desc}</p>
                      </div>
                    ))}
                  </div>
                </TracingBeam>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Cookies & analytics — Bento */}
      <section className="py-20 md:py-32">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-sm tracking-wide text-muted-foreground">Cookies</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl leading-tight">
                Cookies &amp; analytics
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                If analytics are enabled, they’re used to understand aggregate traffic patterns—not to identify you
                personally.
              </p>
            </div>
            <div className="md:col-span-7">
              <BentoGrid className="mx-auto">
                {[
                  { title: 'Essential', description: 'Used for core site functionality.', img: '/images/office.png' },
                  { title: 'Performance', description: 'Helps us improve load speed and usability.', img: '/images/meeting.png' },
                  { title: 'No ad targeting', description: 'We do not run behavioral advertising on this site.', img: '/images/handshake.png' },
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

      {/* Disclaimer — CTA (assigned) */}
      <section className="py-20 md:py-32 bg-muted/30">
        <motion.div {...fadeUp} className="mx-auto max-w-6xl px-6">
          <CTAGlass
            headline="Legal disclaimer"
            description="This website is for informational purposes only and does not constitute legal advice. Prior results do not guarantee a similar outcome."
            ctaLabel="Request consultation"
            ctaHref="/contact"
            secondaryCtaLabel="Back to home"
            secondaryCtaHref="/"
          />
        </motion.div>
      </section>
    </div>
  )
}
