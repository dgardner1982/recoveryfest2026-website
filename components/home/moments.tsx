import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const tiles = [
  {
    src: '/images/slide1.jpg',
    alt: 'A boy holding a bubble wand while a friend plays a target game',
    className: 'col-span-2 row-span-2 md:col-span-5',
  },
  {
    src: '/images/slide3.jpg',
    alt: 'Two women holding up a printed Recovery Fest t-shirt',
    className: 'md:col-span-4',
  },
  {
    src: '/images/slide5.jpg',
    alt: 'Yellow Recovery Fest wristbands',
    className: 'md:col-span-3',
  },
  {
    src: '/images/slide7.jpg',
    alt: 'Attendees visiting resource tables inside the venue',
    className: 'col-span-2 md:col-span-7',
  },
  {
    src: '/images/slide2.jpg',
    alt: 'A mother taking a photo of a Recovery Fest t-shirt while holding her baby',
    className: 'md:col-span-4',
  },
  {
    src: '/images/slide6.jpg',
    alt: 'Neighbors playing cornhole outside the venue',
    className: 'md:col-span-4',
  },
  {
    src: '/images/slide9.jpg',
    alt: 'Two attendees shaking hands',
    className: 'col-span-2 md:col-span-4',
  },
]

export function Moments() {
  return (
    <section className="bg-muted px-4 py-24 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-accent">Moments</p>
            <h2 className="font-heading display-tight text-4xl font-extrabold md:text-7xl">Experience the joy</h2>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-6 py-3.5 font-bold text-background transition-transform hover:scale-[1.04] active:scale-95"
          >
            View the photo gallery
            <ArrowUpRight
              className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul className="mt-14 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-12 md:gap-4">
          {tiles.map((tile) => (
            <li key={tile.src} className={`group reveal relative overflow-hidden rounded-3xl ${tile.className}`}>
              <Image
                src={tile.src || '/placeholder.svg'}
                alt={tile.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
