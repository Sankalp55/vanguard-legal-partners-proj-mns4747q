'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/blocks/ContactForm'
import { FAQAccordion } from '@/components/blocks/FAQAccordion'
import { FeaturesGrid } from '@/components/blocks/FeaturesGrid'
import { CTASparkles } from '@/components/blocks/CTASparkles'

import { TracingBeam } from '@/components/ui/effects/TracingBeam'
import { ParallaxScroll } from '@/components/ui/effects/ParallaxScroll'
import { MovingBorder } from '@/components/ui/effects/MovingBorder'

import { GridBackground } from '@/components/ui/backgrounds/GridBackground'

const sectionAnim = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
}

export default function ContactPage() {
  return (
    <div className="bg-background">
      {/* HERO */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 relative">
        <GridBackground />
        <div className="container mx-auto px-4 relative">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Contact</p>
              <h1 className="mt-3 font-[family-name:var(--font-heading)] text-4xl md:text-5xl font-bold leading-tight">
                Confidential intake for corporate matters.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground">
                Use the form to request a consultation. For urgent time-sensitive matters, call directly during business
                hours.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <MovingBorder duration={2800}>
                  <Button size="lg" className="rounded-full px-8 shadow-lg hover:shadow-xl transition-all" asChild>
                    <Link href="tel:+13125550148">Call (312) 555-0148</Link>
                  </Button>
                </MovingBorder>
                <Button variant="outline" size="lg" className="rounded-full px-8 hover:shadow-xl transition-all" asChild>
                  <Link href="/practice-areas">View Practice Areas</Link>
                </Button>
              </div>

              <div className="mt-10 rounded-xl border-2 border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <p className="text-sm text-muted-foreground">
                  Do not include sensitive information. Submitting an inquiry does not create an attorney-client
                  relationship.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-[380px] w-full">
                  <Image
                    src="/images/hero.png"
                    alt="Confidential intake"
                    fill
                    className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                    priority
                  />
                </div>
                <div className="p-6 border-t-2 border-border">
                  <p className="text-sm text-muted-foreground">
                    Chicago office • Mon–Fri • 8:30am–6:00pm CT • Rapid response for time-sensitive matters
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CONTACT FORM */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">Send a message</p>
              <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
                We’ll reply promptly with next steps.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We confirm receipt, run a conflict check, and propose a scope aligned to your timeline and decision
                points.
              </p>

              <div className="mt-8 relative h-56 w-full overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                <Image
                  src="/images/office.png"
                  alt="Chicago office location"
                  fill
                  className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                />
              </div>

              <div className="mt-6 rounded-xl border-2 border-border bg-card p-6 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="space-y-2 text-sm text-muted-foreground">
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
                  headline="Send a message"
                  subheadline="Do not include sensitive information. Submitting this form does not create an attorney-client relationship."
                  contactInfo={[
                    { label: 'Email', value: 'intake@vanguardlegalpartners.com' },
                    { label: 'Phone', value: '(312) 555-0148' },
                    { label: 'Office', value: '200 W Madison St, Suite 2100, Chicago' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* WHAT HAPPENS NEXT — TracingBeam wrap (advanced) */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <TracingBeam>
            <motion.div {...sectionAnim} className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6">
                <h2 className="font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">What happens next</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  A straightforward intake process with clear communication—built for corporate teams.
                </p>

                <div className="mt-8">
                  <FeaturesGrid
                    headline="Intake process"
                    subheadline="Clear steps, defined expectations."
                    features={[
                      {
                        title: 'Response within one business day',
                        description:
                          'We confirm receipt and request any missing context needed for an initial assessment.',
                      },
                      {
                        title: 'Conflict check',
                        description:
                          'We run a conflict check before discussing substantive details.',
                      },
                      {
                        title: 'Consultation + scope',
                        description:
                          'We outline options, likely timelines, and a proposed scope of work.',
                      },
                      {
                        title: 'Engagement letter',
                        description:
                          'If you proceed, we formalize the engagement and begin work immediately.',
                      },
                    ]}
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative overflow-hidden rounded-xl border-2 border-border bg-card shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-[420px] w-full">
                    <Image
                      src="/images/meeting.png"
                      alt="Intake steps"
                      fill
                      className="object-cover opacity-90 hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 border-t-2 border-border">
                    <p className="text-sm text-muted-foreground">
                      We aim to reduce uncertainty quickly: decision points, ownership, and a plan you can circulate
                      internally.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </TracingBeam>
        </div>
      </section>

      {/* GALLERY — Parallax (advanced) */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <p className="text-sm tracking-widest text-muted-foreground uppercase">Office + Operations</p>
            <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl md:text-4xl font-bold">
              Built for discretion.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Secure workflows and careful messaging—especially in investigations and high-sensitivity disputes.
            </p>
          </div>

          <div className="mt-10">
            <ParallaxScroll
              images={['/images/handshake.png', '/images/team-1.png', '/images/team-2.png', '/images/team-3.png']}
            />
          </div>
        </div>
      </motion.section>

      {/* FAQ */}
      <motion.section {...sectionAnim} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="rounded-xl border-2 border-border bg-card p-8 shadow-sm hover:shadow-xl transition-all duration-300">
            <FAQAccordion
              headline="Intake FAQ"
              subheadline="Common intake questions for corporate clients."
              items={[
                {
                  question: 'Is my message confidential?',
                  answer:
                    'We treat inquiries with discretion; however, confidentiality and privilege are not guaranteed until an engagement is established and conflicts are cleared.',
                },
                {
                  question: 'Can you sign an NDA before details are shared?',
                  answer:
                    'In many cases, yes. We can discuss an NDA after an initial conflict check and basic intake.',
                },
                {
                  question: 'Do you offer virtual consultations?',
                  answer:
                    'Yes. We offer phone and video consultations for Chicago and out-of-state clients.',
                },
              ]}
            />
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section {...sectionAnim} className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <CTASparkles
            headline="Prefer a direct conversation?"
            description="Call during business hours for time-sensitive matters."
            ctaLabel="Call Now"
            ctaHref="tel:+13125550148"
            secondaryCtaLabel="View Practice Areas"
            secondaryCtaHref="/practice-areas"
          />
        </div>
      </motion.section>
    </div>
  )
}
