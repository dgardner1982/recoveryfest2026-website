import { cn } from '@/lib/utils'
import { SunRays } from '@/components/sun-rays'
import { YouTubeEmbed } from '@/components/youtube-embed'

type Video =
  | { type: 'youtube'; id: string; title: string }
  | { type: 'file'; id: string; title: string; src: string }

const videos: Video[] = [
  { type: 'youtube', id: '9hybir7nolQ', title: 'Recovery Fest Experience' },
  { type: 'youtube', id: 'ZSF2bYwcl_o', title: 'Recovery Fest Highlights' },
  {
    type: 'file',
    id: 'recovery-fest-2026-reel',
    title: 'Recovery Fest 2026 Reel',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/RF%20Reel-wPjzjagjZ38boFsYyzXni3RSv3XbVL.mp4',
  },
]

export function Videos() {
  return (
    <section className="relative isolate overflow-hidden bg-deep px-4 py-24 text-primary-foreground md:py-32">
      <SunRays className="-left-1/3 -top-1/2 -z-10 w-[100vmax] opacity-15" />
      <div className="container mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-secondary">Watch</p>
          <h2 className="font-heading display-tight text-4xl font-extrabold text-balance md:text-6xl">
            Want to see what Recovery Fest is all about?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-primary-foreground/75 text-pretty">
            Watch these videos to experience the joy, hope, and community that makes Recovery Fest such a special
            celebration. See highlights from past events and discover why this festival has been bringing people
            together for over two decades.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {videos.map((video) => (
            <figure
              key={video.id}
              className={cn('reveal', video.type === 'file' && 'mx-auto w-full max-w-sm md:col-span-2')}
            >
              {video.type === 'youtube' ? (
                <YouTubeEmbed
                  videoId={video.id}
                  title={video.title}
                  className="rounded-[2rem] shadow-2xl ring-1 ring-white/20"
                />
              ) : (
                <div className="mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-[2rem] bg-foreground/10 shadow-2xl ring-1 ring-white/20">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={video.title}
                    className="h-full w-full"
                  >
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
              )}
              <figcaption className="mt-4 text-center font-heading text-2xl font-bold">{video.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
