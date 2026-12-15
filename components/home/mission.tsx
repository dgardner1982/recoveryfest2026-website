import { HeartPulse, House, Sparkles, Users } from 'lucide-react'

const pillars = [
  { icon: HeartPulse, word: 'Health', note: 'Care for body and mind', className: 'bg-leaf text-secondary-foreground' },
  { icon: House, word: 'Home', note: 'A safe, stable place to land', className: 'bg-sky text-secondary-foreground' },
  { icon: Sparkles, word: 'Purpose', note: 'A reason to keep going', className: 'bg-accent text-accent-foreground' },
  { icon: Users, word: 'Community', note: 'People who show up', className: 'bg-primary text-primary-foreground' },
]

export function Mission() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">Our mission</p>
        <h2 className="font-heading display-tight max-w-4xl text-4xl font-extrabold text-balance md:text-7xl">
          Building a stronger recovery community
        </h2>

        <p className="mt-10 max-w-3xl text-xl leading-relaxed text-foreground/80 text-pretty md:text-2xl md:leading-relaxed">
          Since its beginning, <strong className="text-foreground">Recovery Fest</strong> has been a beacon of hope,
          connection, and support for those impacted by addiction and mental health challenges. More than just a
          celebration, this event serves as a powerful way to{' '}
          <mark className="rounded bg-secondary px-1.5 font-semibold text-secondary-foreground [box-decoration-break:clone]">
            break stigma, raise awareness, and connect individuals with essential recovery resources
          </mark>
          . Whether you&apos;re in recovery, supporting a loved one, or simply passionate about the cause, this festival
          is for everyone who believes in{' '}
          <strong className="text-foreground">healing, second chances, and a brighter future.</strong>
        </p>

        <div className="mt-16">
          <p className="mb-5 font-heading text-2xl font-bold md:text-3xl">We invest in&hellip;</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <li
                key={pillar.word}
                className={`reveal card-lift flex min-h-56 flex-col justify-between rounded-[2rem] p-6 ${pillar.className}`}
              >
                <pillar.icon className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="font-heading display-tight text-4xl font-extrabold">{pillar.word}</p>
                  <p className="mt-2 text-sm font-medium opacity-85">{pillar.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
