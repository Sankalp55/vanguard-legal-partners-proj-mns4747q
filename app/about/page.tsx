import Image from 'next/image'
import Link from 'next/link'

type TeamMember = {
  name: string
  role: string
  bio: string
  imageUrl: string
}

export default function AboutPage() {
  const team: TeamMember[] = [
    {
      name: 'Evelyn Hart, J.D.',
      role: 'Managing Partner',
      bio: 'M&A and governance counsel for founder-led and sponsor-backed companies.',
      imageUrl: '/images/team-1.png',
    },
    {
      name: 'Noah Bennett, J.D.',
      role: 'Partner',
      bio: 'Commercial litigation and dispute resolution with a focus on complex business matters.',
      imageUrl: '/images/team-2.png',
    },
    {
      name: 'Sophia Reed, J.D.',
      role: 'Partner',
      bio: 'Employment and compliance counsel for growing teams and regulated industries.',
      imageUrl: '/images/team-3.png',
    },
  ]

  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <section className="mb-16">
        <h1 className="text-4xl font-semibold tracking-tight">About</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          We help businesses navigate transactions, disputes, and day-to-day legal needs with
          practical, business-first advice.
        </p>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-semibold">Our Team</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div key={member.name} className="rounded-xl border p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border">
                  <Image
                    src={member.imageUrl}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div>
                  <div className="font-medium">{member.name}</div>
                  <div className="text-sm text-muted-foreground">{member.role}</div>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border p-8">
        <h2 className="text-2xl font-semibold">Work with us</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Tell us about your matter and we’ll connect you with the right attorney.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background"
          >
            Contact
          </Link>
        </div>
      </section>
    </main>
  )
}
