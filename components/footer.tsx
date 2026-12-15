import Link from 'next/link'
import { Facebook, Mail, MapPin, Phone } from 'lucide-react'
import { Logo } from '@/components/logo'
import { SunRays } from '@/components/sun-rays'
import { EVENT } from '@/lib/event'

const explore = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Photo Gallery' },
  { href: '/tshirt-contest', label: 'T-Shirt Contest' },
  { href: EVENT.donateUrl, label: 'Donate', external: true },
]

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-deep text-primary-foreground">
      <SunRays className="-bottom-[60%] -left-[25%] -z-10 w-[90vmax] opacity-20" />

      <div className="container mx-auto max-w-6xl px-4 pt-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo variant="light" className="h-24" />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-primary-foreground/75 text-pretty">
              A free, family-friendly recovery community celebration in Holland, Michigan. Twenty-three years of
              hope, connection, and celebration.
            </p>
            <a
              href={EVENT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
              Recovery Fest on the Lakeshore
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">Explore</h2>
            <ul className="space-y-3 font-heading text-2xl font-bold">
              {explore.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-secondary"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className="transition-colors hover:text-secondary">
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-secondary">Get in touch</h2>
            <ul className="space-y-4 text-primary-foreground/85">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={EVENT.phoneHref} className="hover:text-secondary">
                  {EVENT.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a href={`mailto:${EVENT.email}`} className="break-all hover:text-secondary">
                  {EVENT.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>
                  {EVENT.venue}
                  <br />
                  {EVENT.street}
                  <br />
                  {EVENT.city}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-heading display-tight mt-20 select-none text-[clamp(3.5rem,15.5vw,13rem)] font-extrabold text-secondary/95"
        >
          Recovery Fest
        </p>

        <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Recovery Fest. All rights reserved.</p>
          <p>Made with hope in Holland, MI</p>
        </div>
      </div>
    </footer>
  )
}
