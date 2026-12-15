import { Accessibility, Car, Facebook, Navigation, Phone, Users } from 'lucide-react'
import { DIRECTIONS_URL, EVENT } from '@/lib/event'

const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`${EVENT.street}, ${EVENT.city}`)}&z=15&output=embed`

const amenities = [
  { icon: Car, label: 'Free on-site parking' },
  { icon: Accessibility, label: 'Wheelchair accessible' },
  { icon: Accessibility, label: 'ADA compliant facilities' },
  { icon: Users, label: 'Family-friendly' },
]

export function VenueMap() {
  return (
    <section id="location" className="bg-muted px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">Get there</p>
        <h2 className="font-heading display-tight text-4xl font-extrabold md:text-7xl">Location &amp; directions</h2>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          <div className="relative min-h-[26rem] overflow-hidden rounded-[2rem] bg-card ring-1 ring-border lg:col-span-7 lg:min-h-full">
            <iframe
              src={embedUrl}
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map of The Salvation Army, 104 Clover St, Holland, MI"
              className="absolute inset-0 h-full w-full"
            />
          </div>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-[2rem] bg-secondary p-7 text-secondary-foreground md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Venue</p>
              <h3 className="font-heading display-tight mt-2 text-4xl font-extrabold">{EVENT.venue}</h3>
              <p className="mt-2 text-lg font-medium">
                {EVENT.street}, {EVENT.city}
              </p>
              <p className="mt-6 font-bold">{EVENT.dateLong}</p>
              <p className="font-medium">3:00pm &ndash; 6:00pm</p>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-secondary-foreground px-7 py-3.5 font-bold text-secondary transition-transform hover:scale-[1.04] active:scale-95"
              >
                <Navigation className="h-5 w-5" aria-hidden="true" />
                Get directions
              </a>
            </div>

            <div className="rounded-[2rem] bg-card p-7 ring-1 ring-border md:p-9">
              <h3 className="font-heading text-2xl font-bold">Parking &amp; accessibility</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {amenities.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 text-sm font-medium">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] bg-deep p-7 text-primary-foreground md:p-9">
              <h3 className="font-heading text-2xl font-bold">Need help finding us?</h3>
              <div className="mt-4 flex flex-col gap-3 font-semibold">
                <a href={EVENT.phoneHref} className="inline-flex items-center gap-3 hover:text-secondary">
                  <Phone className="h-5 w-5 text-secondary" aria-hidden="true" />
                  {EVENT.phone}
                </a>
                <a
                  href={EVENT.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-secondary"
                >
                  <Facebook className="h-5 w-5 text-secondary" aria-hidden="true" />
                  RecoveryFest on the LakeShore
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
