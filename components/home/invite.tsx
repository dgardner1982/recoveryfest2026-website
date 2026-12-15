import { Countdown } from '@/components/home/countdown'

export function Invite() {
  return (
    <section className="px-4 py-24 md:py-32">
      <div className="container mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="reveal lg:col-span-7">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">24th Annual Event</p>
          <p className="font-heading display-tight text-4xl font-bold text-balance md:text-6xl">
            Mark your calendars! Recovery Fest is happening on{' '}
            <span className="inline-block rounded-lg bg-secondary px-2 py-1 leading-tight [box-decoration-break:clone]">September 9, 2026</span> at The
            Salvation Army in Holland, MI.
          </p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Join us for an event full of fun, food, family friendly activities, connection and valuable resources.
          </p>
        </div>
        <div className="reveal lg:col-span-5">
          <Countdown />
        </div>
      </div>
    </section>
  )
}
