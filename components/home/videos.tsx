import { SunRays } from '@/components/sun-rays'
import { YouTubeEmbed } from '@/components/youtube-embed'

const videos = [
  { id: '9hybir7nolQ', title: 'Recovery Fest Highlights', offset: '' },
  { id: 'ZSF2bYwcl_o', title: 'Recovery Fest Experience', offset: 'md:mt-16' },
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
            <figure key={video.id} className={`reveal ${video.offset}`}>
              <YouTubeEmbed
                videoId={video.id}
                title={video.title}
                className="rounded-[2rem] shadow-2xl ring-1 ring-white/20"
              />
              <figcaption className="mt-4 font-heading text-2xl font-bold">{video.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
