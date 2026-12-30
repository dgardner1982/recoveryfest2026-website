'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Heart } from 'lucide-react'
import { Logo } from '@/components/logo'
import { EVENT } from '@/lib/event'

const links = [
  { href: '/', label: 'Home' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/tshirt-contest', label: 'T-Shirt Contest' },
  { href: '/#location', label: 'Location' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5 md:px-6">
      <div className="mx-auto max-w-6xl rounded-[1.75rem] border border-white/15 bg-deep/90 text-primary-foreground shadow-[0_8px_40px_-12px_rgba(40,20,90,0.55)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 py-2 pl-4 pr-2 text-[rgba(252,251,255,0.06)] md:pl-6">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Logo variant="light" className="h-12 md:h-14" priority />
            <span className="sr-only">Recovery Fest home</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground/80 transition-colors hover:bg-white/10 hover:text-secondary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={EVENT.donateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground transition-transform hover:scale-[1.04] active:scale-95"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              Donate
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="flex h-10 w-10 items-center justify-center rounded-full text-primary-foreground hover:bg-white/10 md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/15 px-3 pb-3 pt-2 md:hidden">
            <ul className="flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-heading text-xl font-bold text-primary-foreground hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
