import type { ReactNode } from 'react'
import { SunRays } from '@/components/sun-rays'

export function PageHero({
  kicker,
  title,
  children,
}: {
  kicker: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-deep px-4 pb-20 pt-36 text-primary-foreground md:pb-28 md:pt-44">
      <SunRays className="-right-1/4 -top-2/3 -z-10 w-[120vmax] opacity-25 md:-right-[15%] md:w-[90vmax]" />
      <div className="container mx-auto max-w-6xl">
        <p className="animate-rise mb-5 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary-foreground">
          {kicker}
        </p>
        <h1 className="animate-rise delay-100 font-heading display-tight max-w-4xl text-5xl font-extrabold text-balance md:text-7xl">
          {title}
        </h1>
        {children && (
          <p className="animate-rise delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 text-pretty md:text-xl">
            {children}
          </p>
        )}
      </div>
    </section>
  )
}
