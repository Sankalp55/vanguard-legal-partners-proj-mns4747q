import type { Metadata } from 'next';
import Link from 'next/link';

// NOTE: This file previously failed type-checking because `Feature` requires an `icon`.
// We keep the existing UI intact and add a minimal `icon` value to each feature.

export const metadata: Metadata = {
  title: 'About',
  description: 'About'
};

type Feature = {
  title: string;
  description: string;
  icon: React.ReactNode;
};

export default function AboutPage() {
  const IconDot = (
    <span
      aria-hidden="true"
      className="inline-block h-2 w-2 rounded-full bg-current opacity-70"
    />
  );

  const features: Feature[] = [
    {
      title: 'Intake + risk framing',
      description:
        'We define objectives, stakeholders, timelines, and constraints—then outline immediate next steps.',
      icon: IconDot
    },
    {
      title: 'Decision-ready options',
      description:
        'You get clear paths forward with tradeoffs, costs, and timing—so you can act with confidence.',
      icon: IconDot
    },
    {
      title: 'Execution support',
      description:
        'We coordinate with internal teams and external counsel to keep work moving and outcomes aligned.',
      icon: IconDot
    }
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="space-y-6">
        <h1 className="text-4xl font-semibold tracking-tight">About</h1>
        <p className="text-muted-foreground max-w-2xl">
          Practical, business-first legal support designed for corporate decision-making under pressure.
        </p>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold">How we work</h2>
          <p className="text-muted-foreground mt-2 max-w-3xl">
            We focus on clarity, speed, and outcomes. Our process is built to reduce uncertainty and
            help teams move.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border bg-background p-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 text-foreground">{f.icon}</div>
                  <div>
                    <div className="font-medium">{f.title}</div>
                    <div className="text-muted-foreground mt-1 text-sm">
                      {f.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-10">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border px-4 py-2 text-sm font-medium"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
