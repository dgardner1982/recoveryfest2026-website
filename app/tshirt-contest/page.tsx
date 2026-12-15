'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { CalendarDays, Check, Clock, FileText, Heart, Mail, MapPin, Star, X } from 'lucide-react'
import { SunRays } from '@/components/sun-rays'

type Address = { address: string; coords: string }
type Location = { name: string; addresses: Address[] }

const locations: Location[] = [
  {
    name: 'Community Mental Health',
    addresses: [
      { address: '12265 James St. Holland, MI 49424', coords: '12265 James Street Holland MI 49424' },
      { address: '1111 Fulton Street, Grand Haven, MI 49424', coords: '1111 Fulton Street Grand Haven MI 49424' },
    ],
  },
  {
    name: 'Reach for Recovery',
    addresses: [
      { address: '483 Century Ln Holland, MI 49423', coords: '483 Century Lane Holland MI 49423' },
      { address: '700 Washington Ave Suite 220 Grand Haven 49417', coords: '700 Washington Avenue Suite 220 Grand Haven MI 49417' },
    ],
  },
  {
    name: 'Arbor Circle',
    addresses: [{ address: '412 Century Ln, Holland, MI 49423', coords: '412 Century Lane Holland MI 49423' }],
  },
  {
    name: 'Sobar Recovery Community Center',
    addresses: [{ address: '347 Hoover Blvd, Holland, MI 49423', coords: '347 Hoover Boulevard Holland MI 49423' }],
  },
  {
    name: '58th District Court Probation',
    addresses: [{ address: '85 W 8th St. Holland, MI 49423', coords: '85 West 8th Street Holland MI 49423' }],
  },
  {
    name: 'Samaritas',
    addresses: [{ address: '2450 Van Ommen Dr Suite C Holland MI 49424', coords: '2450 Van Ommen Drive Suite C Holland MI 49424' }],
  },
]

const DEADLINE = new Date('2026-08-21T17:00:00').getTime()

function CountdownTimer({ targetDate }: { targetDate: number }) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  if (now === null) return <div className="h-[104px]" aria-hidden="true" />

  const distance = targetDate - now
  if (distance <= 0) {
    return (
      <div className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/10 px-6 py-5 backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Entries</p>
        <p className="font-heading mt-1 text-2xl font-extrabold">Submissions are closed</p>
      </div>
    )
  }

  const units = [
    { label: 'Days', value: Math.floor(distance / 86400000) },
    { label: 'Hours', value: Math.floor((distance % 86400000) / 3600000) },
    { label: 'Mins', value: Math.floor((distance % 3600000) / 60000) },
    { label: 'Secs', value: Math.floor((distance % 60000) / 1000) },
  ]

  return (
    <div className="rounded-3xl border border-primary-foreground/15 bg-primary-foreground/10 px-6 py-5 backdrop-blur">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">Time left to enter</p>
      <div className="mt-3 grid grid-cols-4 gap-4 text-center">
        {units.map((unit) => (
          <div key={unit.label}>
            <p className="font-heading text-3xl font-extrabold tabular-nums">{String(unit.value).padStart(2, '0')}</p>
            <p className="text-xs text-primary-foreground/70">{unit.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-deep/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[2rem] bg-card p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h2 className="font-heading display-tight text-2xl font-extrabold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted transition-colors hover:bg-border"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default function Page() {
  const [showModal, setShowModal] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [showDropOffModal, setShowDropOffModal] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('cmhcustomerservices@miottawa.org')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleOpenMaps = (address: string) => {
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(address)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <section className="relative isolate overflow-hidden bg-deep px-4 pb-20 pt-36 text-primary-foreground md:pb-28 md:pt-44">
        <SunRays className="-right-1/4 -top-2/3 -z-10 w-[120vmax] opacity-25 md:-right-[15%] md:w-[90vmax]" />
        <div className="container mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="animate-rise mb-5 inline-flex rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary-foreground">
              T-shirt design contest
            </p>
            <h1 className="animate-rise delay-100 font-heading display-tight text-5xl font-extrabold text-balance md:text-7xl">
              Draw what <span className="text-secondary">recovery</span> looks like.
            </h1>
            <p className="animate-rise delay-200 mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/80 text-pretty md:text-xl">
              A community design contest celebrating recovery. Your artwork could be printed on t-shirts for Recovery Fest and
              displayed at the event.
            </p>
          </div>
          <div className="animate-rise delay-300 flex flex-col gap-4 lg:w-80">
            <CountdownTimer targetDate={DEADLINE} />
            <a
              href="https://maps.google.com/?q=The+Salvation+Army,+104+Clover+Street,+Holland,MI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5 px-6 py-5 transition-colors hover:bg-primary-foreground/10"
            >
              <MapPin className="mt-1 size-5 shrink-0 text-secondary" aria-hidden="true" />
              <span>
                <span className="block font-bold">September 9 &middot; 3:00 – 6:00 PM</span>
                <span className="block text-sm text-primary-foreground/75">The Salvation Army, 104 Clover Street, Holland, MI</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="font-heading display-tight max-w-3xl text-3xl font-extrabold text-balance md:text-5xl">
          Read the details, then send us your design.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <article className="card-lift rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-10">
            <h3 className="font-heading display-tight text-3xl font-extrabold text-secondary">What is it?</h3>
            <p className="mt-4 text-lg leading-relaxed text-primary-foreground/85">
              Create a design about recovery and it could be printed on t-shirts for Recovery Fest.
            </p>
            <p className="mt-6 border-t border-primary-foreground/20 pt-4 font-semibold">The winner gets featured at the event.</p>
          </article>

          <article className="card-lift rounded-[2rem] bg-sky p-8 text-secondary-foreground md:p-10">
            <h3 className="font-heading display-tight text-3xl font-extrabold">Design requirements</h3>
            <ul className="mt-4 space-y-2 text-lg">
              {['8½" × 11" format', 'Black or blue ink only', 'Black pencil acceptable', 'Recovery-themed'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Check className="size-5 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-secondary-foreground/20 pt-4 font-semibold">Cardstock is available at drop-off locations.</p>
          </article>

          <article className="card-lift rounded-[2rem] bg-secondary p-8 text-secondary-foreground md:p-10">
            <h3 className="font-heading display-tight text-3xl font-extrabold">Design ideas</h3>
            <p className="mt-4 text-lg">Show us your vision of recovery:</p>
            <ul className="mt-3 space-y-2 text-lg">
              {['What recovery looks like to you', 'What recovery has done for you', 'What recovery means to you'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <Heart className="size-5 shrink-0 fill-current" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-secondary-foreground/20 pt-4 font-semibold">The possibilities are endless.</p>
          </article>

          <article className="card-lift rounded-[2rem] bg-deep p-8 text-primary-foreground md:p-10">
            <h3 className="font-heading display-tight text-3xl font-extrabold text-secondary">Event location</h3>
            <p className="mt-4 text-xl font-bold">The Salvation Army</p>
            <p className="text-lg text-primary-foreground/80">104 Clover Street</p>
            <p className="text-lg text-primary-foreground/80">Holland, MI</p>
            <p className="mt-6 border-t border-primary-foreground/20 pt-4 font-semibold">All submissions will be displayed at Recovery Fest.</p>
          </article>
        </div>

        <div className="mt-4 rounded-[2rem] border-2 border-destructive/30 bg-destructive/5 p-8 md:p-10">
          <h3 className="font-heading display-tight flex items-center gap-3 text-3xl font-extrabold text-destructive">
            <Star className="size-7 fill-current" aria-hidden="true" />
            Important
          </h3>
          <ul className="mt-5 grid gap-3 text-lg font-semibold md:grid-cols-2">
            {[
              'Write your name and contact info on the back of your design',
              'Black or blue ink or black pencil only. No color, please',
              'One submission per person',
              'Design must be recovery-related in some way',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-1 size-5 shrink-0 text-destructive" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-muted px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading display-tight text-3xl font-extrabold md:text-5xl">Important dates</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: Clock, label: 'Entries due', date: 'August 21', note: 'by 5:00 PM', tone: 'bg-card' },
              { icon: Star, label: 'Winner announced', date: 'August 31', note: 'Winner will be contacted directly', tone: 'bg-card' },
              { icon: Heart, label: 'Recovery Fest', date: 'September 9', note: '3:00 – 6:00 PM', tone: 'bg-secondary' },
            ].map((step) => (
              <li key={step.label} className={`rounded-[2rem] p-8 ${step.tone} text-secondary-foreground`}>
                <span className="flex size-12 items-center justify-center rounded-full bg-deep text-secondary">
                  <step.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-6 text-sm font-bold uppercase tracking-[0.16em] text-muted-foreground">{step.label}</p>
                <p className="font-heading display-tight mt-1 text-4xl font-extrabold text-foreground">{step.date}</p>
                <p className="mt-1 text-foreground/70">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="submit" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <h2 className="font-heading display-tight text-3xl font-extrabold md:text-5xl">How to submit</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <article className="flex flex-col rounded-[2rem] border border-border bg-card p-8">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading display-tight mt-6 text-3xl font-extrabold">In person</h3>
            <p className="mt-2 text-muted-foreground">Drop off at any of these. Select one for its address.</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {locations.map((location) => (
                <li key={location.name}>
                  <button
                    type="button"
                    onClick={() => setSelectedLocation(location)}
                    className="rounded-full bg-muted px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    {location.name}
                  </button>
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col rounded-[2rem] border border-border bg-card p-8">
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading display-tight mt-6 text-3xl font-extrabold">Electronic</h3>
            <p className="mt-2 text-muted-foreground">Send digital designs or photos of your artwork to:</p>
            <p className="mt-4 break-all rounded-2xl bg-muted p-4 font-semibold">cmhcustomerservices@miottawa.org</p>
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-deep px-6 py-3 font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 lg:mt-auto"
            >
              <FileText className="size-5" aria-hidden="true" />
              Submit your design
            </button>
          </article>

          <article className="flex flex-col rounded-[2rem] border border-border bg-card p-8">
            <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
              <CalendarDays className="size-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading display-tight mt-6 text-3xl font-extrabold">By mail</h3>
            <address className="mt-2 not-italic text-muted-foreground">
              <span className="block font-semibold text-foreground">CMH Customer Services</span>
              12265 James Street
              <br />
              Holland, MI 49424
            </address>
            <p className="mt-4 font-semibold underline decoration-secondary decoration-4 underline-offset-4">
              Try not to fold your artwork!
            </p>
          </article>
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-deep p-8 text-primary-foreground md:flex-row md:items-center md:p-10">
          <div>
            <h3 className="font-heading display-tight text-3xl font-extrabold md:text-4xl">Ready to share your vision?</h3>
            <p className="mt-2 text-primary-foreground/75">
              Questions? Contact Daniel Gardner at{' '}
              <a href="mailto:dgardner@miottawa.org" className="font-bold text-secondary underline">
                dgardner@miottawa.org
              </a>
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowDropOffModal(true)}
            className="shrink-0 rounded-full bg-secondary px-7 py-4 font-extrabold text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            Find a drop-off location
          </button>
        </div>
      </section>

      {showDropOffModal && (
        <Modal title="Drop-off locations" onClose={() => setShowDropOffModal(false)}>
          <p className="mb-5 text-muted-foreground">Choose an organization to view addresses and get directions.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {locations.map((location) => (
              <button
                key={location.name}
                type="button"
                onClick={() => {
                  setSelectedLocation(location)
                  setShowDropOffModal(false)
                }}
                className="rounded-2xl border border-border bg-background p-4 text-left transition-colors hover:border-primary hover:bg-muted"
              >
                <span className="block font-bold">{location.name}</span>
                <span className="mt-1 block text-xs font-semibold text-primary">View addresses</span>
              </button>
            ))}
          </div>
        </Modal>
      )}

      {selectedLocation && (
        <Modal title={selectedLocation.name} onClose={() => setSelectedLocation(null)}>
          <p className="mb-5 text-muted-foreground">Select an address to open it in maps.</p>
          <div className="space-y-3">
            {selectedLocation.addresses.map((addr) => (
              <button
                key={addr.address}
                type="button"
                onClick={() => handleOpenMaps(addr.coords)}
                className="w-full rounded-2xl border border-border bg-background p-4 text-left transition-colors hover:border-primary hover:bg-muted"
              >
                <span className="block font-bold">{addr.address}</span>
                <span className="mt-1 block text-xs font-semibold text-primary">Open in maps</span>
              </button>
            ))}
          </div>
        </Modal>
      )}

      {showModal && (
        <Modal title="Submit your design" onClose={() => setShowModal(false)}>
          <p className="mb-5 text-muted-foreground">
            Send your recovery-inspired t-shirt design (PDF, JPEG, PNG, or Word document) to:
          </p>
          <p className="mb-5 break-all rounded-2xl bg-muted p-4 text-center font-mono text-base font-bold">
            cmhcustomerservices@miottawa.org
          </p>
          <div className="mb-6 rounded-2xl border border-border p-4">
            <p className="mb-2 text-sm font-bold">Don&apos;t forget to include:</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Your name and contact information</li>
              <li>Your design file (PDF, JPEG, PNG, or Word)</li>
              <li>Submission deadline: August 21 at 5 PM</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`w-full rounded-full px-4 py-3 font-bold transition-colors ${
              copied ? 'bg-leaf text-secondary-foreground' : 'bg-primary text-primary-foreground hover:bg-primary/90'
            }`}
          >
            {copied ? 'Copied!' : 'Copy email address'}
          </button>
        </Modal>
      )}
    </main>
  )
}
