import { EVENT } from '@/lib/event'

const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(`${EVENT.street}, ${EVENT.city}`)}&z=15&output=embed`

export function VenueMap() {
  return (
    <section id="location" className="bg-muted px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">Get there</p>
        <h2 className="font-heading display-tight text-4xl font-extrabold md:text-7xl">
          Location- Official Location and Date will be announced soon.
        </h2>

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
        </div>
      </div>
    </section>
  )
}
