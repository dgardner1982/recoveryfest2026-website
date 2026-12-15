import Image from 'next/image'
import { CalendarDays, Clock, Heart, MapPin, Navigation, TicketCheck } from 'lucide-react'
import { SunRays } from '@/components/sun-rays'
import { DIRECTIONS_URL, EVENT } from '@/lib/event'

const facts = [
  { icon: CalendarDays, label: 'Date', value: '' },
  { icon: Clock, label: 'Time', value: '3:00 – 6:00 PM' },
  { icon: MapPin, label: 'Place', value: '' },
  { icon: TicketCheck, label: 'Cost', value: 'Free for everyone' },
]

export function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-deep px-4 pb-32 pt-36 text-primary-foreground md:pb-40 md:pt-44">
        <SunRays className="left-1/2 top-[73%] -z-10 w-[130vmax] -translate-x-1/2 -translate-y-1/2 opacity-30 lg:left-auto lg:-right-[10%] lg:-top-[70%] lg:w-[95vmax] lg:translate-x-0 lg:translate-y-0" />
        <div className="pointer-events-none absolute left-1/2 top-[73%] z-0 aspect-square w-[130vmax] -translate-x-1/2 -translate-y-1/2 opacity-30 lg:left-auto lg:-right-[16%] lg:-top-[49%] lg:w-[75vmax] lg:translate-x-0 lg:translate-y-0">
          <Image
            src="/images/logo-light.png"
            alt="Recovery Fest logo"
            width={1648}
            height={1452}
            priority
            sizes="(min-width: 1024px) 28vw, 30vw"
            className="absolute left-1/2 top-1/2 h-auto w-[23%] -translate-x-1/2 -translate-y-1/2"
          />
        </div>

        <div className="relative z-10 container mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary-foreground">
              24th Annual &middot; Free Community Celebration
            </p>

            <h1 className="animate-rise delay-100 font-heading display-tight text-[clamp(3rem,7.4vw,6.5rem)] font-extrabold text-balance">
              Join us in <span className="text-secondary">celebration</span> at Recovery Fest 2027
            </h1>

            <p className="animate-rise delay-200 mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty md:text-xl">
              Stay tuned for Recovery Fest 2027 details
            </p>

            <div className="animate-rise delay-300 mt-10 flex flex-wrap items-center gap-3">
              <a
                href={EVENT.donateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-base font-bold text-secondary-foreground transition-transform hover:scale-[1.04] active:scale-95"
              >
                <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
                Donate to Recovery Fest
              </a>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-7 py-[0.875rem] text-base font-bold transition-colors hover:border-white hover:bg-white/10"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                Get Directions
              </a>
            </div>

            <div className="animate-rise delay-300 mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/5 p-3">
              <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl ring-2 ring-secondary/60">
                <Image
                  src="/images/slide7.jpg"
                  alt="Festival guests connecting at community booths"
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-heading text-base font-bold">A place for everyone</p>
                <p className="mt-1 text-sm leading-relaxed text-primary-foreground/75">Free to attend. All ages welcome.</p>
              </div>
            </div>
          </div>

          <div className="animate-rise delay-200 relative mx-auto h-[26rem] w-full max-w-md sm:h-[32rem] lg:col-span-5 lg:max-w-none">
            <div
              className="animate-float-slow absolute right-0 top-0 aspect-[4/5] w-[74%] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/20"
              style={{ '--r': '3deg', rotate: '3deg' } as React.CSSProperties}
            >
              <Image
                src="/images/slide1.jpg"
                alt="A boy smiling and holding a bubble wand at Recovery Fest"
                fill
                priority
                sizes="(min-width: 1024px) 28vw, 70vw"
                className="object-cover"
              />
            </div>
            <div
              className="animate-float-slow absolute bottom-6 left-0 aspect-[4/3] w-[58%] overflow-hidden rounded-3xl border-4 border-deep shadow-2xl"
              style={{ '--r': '-4deg', rotate: '-4deg', animationDelay: '-3s' } as React.CSSProperties}
            >
              <Image
                src="/images/slide3.jpg"
                alt="Two women holding up a Recovery Fest t-shirt"
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover"
              />
            </div>
            <div
              className="absolute -bottom-2 right-2 flex h-28 w-28 -rotate-12 flex-col items-center justify-center rounded-full bg-leaf text-center text-secondary-foreground shadow-xl sm:h-32 sm:w-32"
              aria-hidden="true"
            >
              <span className="font-heading text-3xl font-extrabold leading-none sm:text-4xl">FREE</span>
              <span className="mt-1 text-[0.65rem] font-bold uppercase tracking-widest">all ages</span>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 -mt-16 px-4 md:-mt-20">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-[2rem] bg-border shadow-[0_30px_60px_-30px_rgba(40,20,90,0.5)] md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-3 bg-card p-5 md:p-7">
              <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                <fact.icon className="h-4 w-4 text-accent" aria-hidden="true" />
                {fact.label}
              </dt>
              <dd className="font-heading text-xl font-bold leading-tight text-foreground text-balance md:text-2xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}
