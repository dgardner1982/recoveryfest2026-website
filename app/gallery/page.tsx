'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { ArrowRight, Expand } from 'lucide-react'
import { PageHero } from '@/components/page-hero'

const galleryImages = [
  { src: '/gallery/image1.jpg', alt: 'Resource table with volunteers connecting with attendees', id: 1 },
  { src: '/gallery/image2.jpg', alt: 'Community ACCESS Line volunteer assisting attendee', id: 2 },
  { src: '/gallery/image3.jpg', alt: 'Recovery Fest volunteers with banner on building', id: 3 },
  { src: '/gallery/image4.jpg', alt: 'Screen printing station volunteer at Recovery Fest', id: 4 },
  { src: '/gallery/image5.jpg', alt: 'Recovery Fest banner displayed on venue', id: 5 },
  { src: '/gallery/image6.jpg', alt: 'Indoor resource fair with attendees and volunteers', id: 6 },
  { src: '/gallery/image7.jpg', alt: 'Attendee receiving Recovery Fest t-shirt', id: 7 },
  { src: '/gallery/image9.jpg', alt: 'Two attendees networking outside at Recovery Fest', id: 9 },
  { src: '/gallery/image10.jpg', alt: 'Family enjoying resources at Recovery Fest table', id: 10 },
  { src: '/gallery/image11.jpg', alt: 'Volunteer speaking with passion at Recovery Fest', id: 11 },
  { src: '/gallery/image12.jpg', alt: 'Two men networking outside venue', id: 12 },
  { src: '/gallery/image13.jpg', alt: 'Person playing cornhole game at Recovery Fest', id: 13 },
  { src: '/gallery/image14.jpg', alt: 'Recovery resources and beaded bracelets at table', id: 14 },
  { src: '/gallery/image15.jpg', alt: 'Community member conversing with resource provider', id: 15 },
  { src: '/gallery/image16.jpg', alt: 'Young attendee holding Recovery Fest 2024 t-shirt', id: 16 },
  { src: '/gallery/image17.jpg', alt: 'Safe Harbor and Samaritas community resource tables', id: 17 },
  { src: '/gallery/image19.jpg', alt: 'Community ACCESS Line 211 representative at table', id: 19 },
  { src: '/gallery/image20.jpg', alt: 'Screen printing volunteer creating Recovery Fest merchandise', id: 20 },
]

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState<(typeof galleryImages)[number] | null>(null)

  return (
    <div className="w-full">
      <PageHero kicker="Years of memories" title={<>Moments that <span className="text-secondary">made it matter</span></>}>
        Faces, tables, tees, and cornhole from past Recovery Fests. Tap any photo to see it larger.
      </PageHero>

      <section className="bg-background px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {galleryImages.map((image) => (
              <li key={image.id} className="mb-4 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActiveImage(image)}
                  className="group relative block w-full overflow-hidden rounded-3xl bg-muted focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
                  aria-label={`Enlarge photo: ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1000}
                    height={1000}
                    sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 flex items-end justify-end bg-gradient-to-t from-deep/60 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <Expand className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Dialog open={!!activeImage} onOpenChange={(open) => !open && setActiveImage(null)}>
        <DialogContent className="max-w-4xl border-none bg-transparent p-0 shadow-none">
          <DialogTitle className="sr-only">{activeImage?.alt}</DialogTitle>
          {activeImage && (
            <div className="relative h-[80vh] w-full overflow-hidden rounded-3xl bg-deep">
              <Image src={activeImage.src} alt={activeImage.alt} fill sizes="90vw" className="object-contain" />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <section className="bg-secondary px-4 py-16 text-secondary-foreground md:py-20">
        <div className="container mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="font-heading display-tight max-w-xl text-4xl font-extrabold text-balance md:text-5xl">
            Be in the next set of photos.
          </h2>
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full bg-deep px-7 py-4 text-base font-bold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Back to Recovery Fest 2026
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
