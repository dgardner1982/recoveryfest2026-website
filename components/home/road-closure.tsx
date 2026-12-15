'use client'

import { useState } from 'react'
import { TriangleAlert, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const MAP_SRC =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Salvation%20Army%20%2811-HDbNv5oCqs5QcAjb7WHSNGYe7jUwvq.jpg'

const details = [
  { term: 'What', description: 'Permitted road closure' },
  { term: 'When', description: 'Beginning Sept. 8, 2026' },
  { term: 'Where', description: '8th St., U.S. 31 to Chicago Dr., Holland Twp.' },
  { term: 'Why', description: 'Storm sewer work' },
]

export function RoadClosure() {
  const [open, setOpen] = useState(false)
  const [zoom, setZoom] = useState(1)

  return (
    <section id="road-closure" className="px-4 pb-24 md:pb-32">
      <div className="container mx-auto max-w-6xl overflow-hidden rounded-[2rem] border-2 border-destructive bg-card">
        <div className="flex items-start gap-4 bg-destructive px-6 py-5 text-destructive-foreground md:items-center md:px-10">
          <TriangleAlert className="mt-1 h-7 w-7 shrink-0 md:mt-0" aria-hidden="true" />
          <h2 className="font-heading text-xl font-extrabold uppercase leading-tight tracking-tight text-balance md:text-3xl">
            Use Chicago Drive to turn down Clover Ave
          </h2>
        </div>

        <div className="grid lg:grid-cols-2">
          <div className="p-6 md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-destructive">Road closure</p>
            <h3 className="mt-3 font-heading display-tight text-3xl font-bold text-balance md:text-4xl">
              8th St., U.S. 31 to Chicago Dr., Holland, begins Sept. 8
            </h3>

            <dl className="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              {details.map((item) => (
                <div key={item.term} className="border-t border-border pt-3">
                  <dt className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{item.term}</dt>
                  <dd className="mt-1 font-semibold">{item.description}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                <strong className="text-foreground">Background:</strong> 8th Street between U.S. 31 and Chicago Drive in
                Holland Township will be closed beginning Tuesday, September 8, 2026, for permitted storm sewer work.
              </p>
              <p>
                This closure should last through Tuesday, September 15, 2026. Please note that all dates are tentative,
                and work is weather dependent.
              </p>
              <p>
                <strong className="text-foreground">Traffic impact:</strong> The detour route is Chicago Dr. to U.S. 31.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setZoom(1)
              setOpen(true)
            }}
            className="group relative flex min-h-72 cursor-zoom-in items-center justify-center bg-muted p-4"
            aria-label="Open road closure map for zooming"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MAP_SRC || '/placeholder.svg'}
              alt="Map showing the 8th Street road closure, Salvation Army, and Chicago Drive to U.S. 31 detour"
              className="max-h-[520px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-5 flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background">
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
              Tap map to zoom
            </span>
          </button>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[calc(100%-1rem)] bg-background p-3 sm:max-w-6xl">
          <DialogHeader className="px-2 pt-1">
            <DialogTitle>8th Street Road Closure Map</DialogTitle>
            <DialogDescription>Use the controls to zoom in on the closure and detour.</DialogDescription>
          </DialogHeader>
          <div className="max-h-[70vh] overflow-auto rounded-md bg-muted p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={MAP_SRC || '/placeholder.svg'}
              alt="Detailed map showing the 8th Street road closure and detour route"
              className="mx-auto block origin-top transition-[width] duration-200"
              style={{ width: `${zoom * 100}%`, maxWidth: 'none' }}
            />
          </div>
          <div className="flex items-center justify-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setZoom((z) => Math.max(1, z - 0.25))}
              disabled={zoom <= 1}
            >
              <ZoomOut data-icon="inline-start" />
              Zoom out
            </Button>
            <span className="min-w-16 text-center text-sm font-semibold">{Math.round(zoom * 100)}%</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setZoom((z) => Math.min(3, z + 0.25))}
              disabled={zoom >= 3}
            >
              <ZoomIn data-icon="inline-start" />
              Zoom in
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
