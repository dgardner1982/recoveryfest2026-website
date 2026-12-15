import { ArrowUpRight, Handshake, Heart } from 'lucide-react'
import { SunRays } from '@/components/sun-rays'
import { EVENT } from '@/lib/event'

export function Support() {
  return (
    <section className="px-4 pb-24 md:pb-32">
      <div className="container mx-auto grid max-w-6xl gap-4 lg:grid-cols-12">
        <div className="reveal relative isolate overflow-hidden rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-12 lg:col-span-7">
          <SunRays className="-bottom-1/2 -right-1/3 -z-10 w-[70rem] opacity-25" />
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-secondary">
            Your support makes Recovery Fest possible
          </p>
          <h2 className="font-heading display-tight text-4xl font-extrabold text-balance md:text-6xl">
            Support recovery, strengthen community
          </h2>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/85 text-pretty">
            Recovery Fest is a <strong className="text-primary-foreground">free community event</strong>, made possible
            by generous donations from individuals and local businesses who believe in the power of recovery. Your
            contributions help us provide{' '}
            <strong className="text-primary-foreground">entertainment, educational materials, food, and outreach efforts</strong>
            &mdash;ensuring that this festival remains a{' '}
            <strong className="text-primary-foreground">safe and welcoming space</strong> for all. Every donation
            strengthens our mission to support those on their recovery journey and bring life-changing resources to the
            community. Thank you for being part of this movement!
          </p>
          <a
            href={EVENT.donateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-secondary px-8 py-4 text-base font-bold text-secondary-foreground transition-transform hover:scale-[1.04] active:scale-95"
          >
            <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
            Donate to Recovery Fest
          </a>
        </div>

        <div className="reveal flex flex-col justify-between rounded-[2rem] bg-secondary p-8 text-secondary-foreground md:p-12 lg:col-span-5">
          <div>
            <Handshake className="h-12 w-12" strokeWidth={1.5} aria-hidden="true" />
            <h2 className="font-heading display-tight mt-8 text-4xl font-extrabold text-balance md:text-5xl">
              Become a sponsor of Recovery Fest
            </h2>
            <p className="mt-6 text-base leading-relaxed text-pretty">
              Support the journey of recovery and make a lasting impact in our community by becoming a sponsor. Your
              partnership will help provide vital resources and raise awareness about recovery services while showcasing
              your commitment to positive social change. Together, we can foster hope, strength, and resilience.
            </p>
            <p className="mt-4 text-base leading-relaxed text-pretty">
              For sponsorship opportunities, send us a message below or email{' '}
              <a href={`mailto:${EVENT.email}`} className="break-all font-bold underline underline-offset-4">
                {EVENT.email}
              </a>
              . We look forward to working with you!
            </p>
          </div>
          <a
            href="#contact"
            className="group mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-secondary-foreground px-7 py-4 font-bold text-secondary transition-transform hover:scale-[1.04] active:scale-95"
          >
            Ask about sponsoring
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
