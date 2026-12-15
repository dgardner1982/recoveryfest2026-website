'use client'

import { useEffect, useState } from 'react'
import { EVENT } from '@/lib/event'

const EVENT_LENGTH_MS = 3 * 60 * 60 * 1000

const tiles = [
  { key: 'days', label: 'Days', className: 'bg-secondary text-secondary-foreground' },
  { key: 'hours', label: 'Hours', className: 'bg-leaf text-secondary-foreground' },
  { key: 'minutes', label: 'Minutes', className: 'bg-sky text-secondary-foreground' },
  { key: 'seconds', label: 'Seconds', className: 'bg-primary text-primary-foreground' },
] as const

export function Countdown() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  const target = new Date(EVENT.dateISO).getTime()

  if (now !== null && now >= target) {
    const live = now < target + EVENT_LENGTH_MS
    return (
      <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-10">
        <p className="font-heading display-tight text-4xl font-extrabold md:text-5xl">
          {live ? "It's happening right now!" : 'Thank you for celebrating with us.'}
        </p>
        <p className="mt-4 text-lg text-primary-foreground/80 text-pretty">
          {live
            ? 'Come on down to The Salvation Army. Admission is free.'
            : 'Recovery Fest 2026 has wrapped. Join our email list below to hear about next year.'}
        </p>
      </div>
    )
  }

  const distance = now === null ? null : target - now
  const values =
    distance === null
      ? { days: '--', hours: '--', minutes: '--', seconds: '--' }
      : {
          days: String(Math.floor(distance / 86_400_000)),
          hours: String(Math.floor((distance % 86_400_000) / 3_600_000)).padStart(2, '0'),
          minutes: String(Math.floor((distance % 3_600_000) / 60_000)).padStart(2, '0'),
          seconds: String(Math.floor((distance % 60_000) / 1000)).padStart(2, '0'),
        }

  return (
    <div role="timer" aria-label="Time until Recovery Fest" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {tiles.map((tile) => (
        <div
          key={tile.key}
          className={`flex aspect-square flex-col items-center justify-center rounded-[1.75rem] ${tile.className}`}
        >
          <span className="font-heading display-tight text-5xl font-extrabold tabular-nums md:text-6xl">
            {values[tile.key]}
          </span>
          <span className="mt-2 text-xs font-bold uppercase tracking-[0.18em] opacity-80">{tile.label}</span>
        </div>
      ))}
    </div>
  )
}
