'use client'

import { useState } from 'react'
import { Heart, Gift, CalendarDays, Mail, Phone } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { PageHero } from '@/components/page-hero'

const predefinedAmounts = ['25', '50', '100', '250', '500']

const impact = [
  { amount: '$25', text: 'Provides recovery resources and materials for 5 individuals' },
  { amount: '$50', text: 'Sponsors meals and refreshments for festival attendees' },
  { amount: '$100', text: 'Helps fund entertainment and activities for families' },
  { amount: '$250+', text: 'Supports outreach programs and community connections' },
]

export default function DonatePage() {
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time')
  const [amount, setAmount] = useState('50')
  const [customAmount, setCustomAmount] = useState('')

  const total = customAmount || amount || '0'

  return (
    <div className="w-full">
      <PageHero kicker="Every gift matters" title={<>Make a <span className="text-secondary">difference</span> today</>}>
        Your donation keeps Recovery Fest free for everyone and brings hope and healing to our community.
      </PageHero>

      <section className="bg-background px-4 py-16 md:py-24">
        <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <form className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_30px_80px_-40px_oklch(0.3_0.12_292/0.35)] md:p-10">
            <h2 className="font-heading display-tight text-3xl font-extrabold md:text-4xl">Donate to Recovery Fest</h2>
            <p className="mt-3 text-muted-foreground">
              Every contribution makes a meaningful impact in supporting recovery and strengthening our community.
            </p>

            <fieldset className="mt-10">
              <legend className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-primary">Frequency</legend>
              <div className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
                {(['one-time', 'monthly'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={donationType === type}
                    onClick={() => setDonationType(type)}
                    className={`rounded-full px-4 py-3 text-sm font-bold transition-colors ${
                      donationType === type ? 'bg-deep text-primary-foreground shadow' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {type === 'one-time' ? 'One-time' : 'Monthly'}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-10">
              <legend className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-primary">Amount</legend>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {predefinedAmounts.map((amt) => {
                  const active = amount === amt && !customAmount
                  return (
                    <button
                      key={amt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setAmount(amt)
                        setCustomAmount('')
                      }}
                      className={`rounded-2xl border-2 px-4 py-4 font-heading text-xl font-extrabold transition-all ${
                        active
                          ? 'border-secondary bg-secondary text-secondary-foreground shadow-md'
                          : 'border-border bg-background hover:border-primary'
                      }`}
                    >
                      ${amt}
                    </button>
                  )
                })}
              </div>
              <div className="relative mt-4">
                <Label htmlFor="custom-amount" className="sr-only">Custom amount</Label>
                <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">$</span>
                <Input
                  id="custom-amount"
                  type="number"
                  min="1"
                  inputMode="decimal"
                  placeholder="Other amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value)
                    setAmount('')
                  }}
                  className="h-14 rounded-2xl pl-10 text-base"
                />
              </div>
            </fieldset>

            <fieldset className="mt-10 space-y-4">
              <legend className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-primary">Your information</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First name *</Label>
                  <Input id="first-name" className="h-12 rounded-xl" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last name *</Label>
                  <Input id="last-name" className="h-12 rounded-xl" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email address *</Label>
                <Input id="email" type="email" className="h-12 rounded-xl" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input id="phone" type="tel" className="h-12 rounded-xl" />
              </div>
            </fieldset>

            <fieldset className="mt-10 space-y-4">
              <legend className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-primary">Payment</legend>
              <div className="space-y-2">
                <Label htmlFor="card-number">Card number *</Label>
                <Input id="card-number" inputMode="numeric" autoComplete="cc-number" className="h-12 rounded-xl" placeholder="1234 5678 9012 3456" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry *</Label>
                  <Input id="expiry" autoComplete="cc-exp" className="h-12 rounded-xl" placeholder="MM/YY" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV *</Label>
                  <Input id="cvv" autoComplete="cc-csc" className="h-12 rounded-xl" placeholder="123" required />
                </div>
              </div>
            </fieldset>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <Checkbox id="anonymous" />
                <Label htmlFor="anonymous" className="cursor-pointer">Make this donation anonymous</Label>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="newsletter" />
                <Label htmlFor="newsletter" className="cursor-pointer">Subscribe to Recovery Fest updates</Label>
              </div>
            </div>

            <button
              type="submit"
              className="mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-secondary px-8 py-5 text-lg font-extrabold text-secondary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
            >
              <Heart className="size-5 fill-current" aria-hidden="true" />
              Give ${total}
              {donationType === 'monthly' ? ' / month' : ''}
            </button>
            <p className="mt-4 text-center text-sm text-muted-foreground">
              Your donation is tax-deductible. Recovery Fest is a 501(c)3 nonprofit organization.
            </p>
          </form>

          <aside className="flex flex-col gap-6">
            <div className="rounded-[2rem] bg-primary p-8 text-primary-foreground">
              <h2 className="font-heading display-tight flex items-center gap-3 text-2xl font-extrabold">
                <Heart className="size-6 text-secondary" aria-hidden="true" />
                Your impact
              </h2>
              <ul className="mt-6 space-y-5">
                {impact.map((item) => (
                  <li key={item.amount} className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                      <Gift className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-xl font-extrabold">{item.amount}</p>
                      <p className="text-sm leading-relaxed text-primary-foreground/80">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[2rem] bg-sky p-8 text-secondary-foreground">
              <h2 className="font-heading display-tight text-2xl font-extrabold">Why donate?</h2>
              <p className="mt-3 leading-relaxed">
                Recovery Fest is completely free for everyone. Your gift pays for live music, speakers, food, activities, and the
                recovery resources thousands of neighbors take home each year.
              </p>
            </div>

            <div className="rounded-[2rem] bg-deep p-8 text-primary-foreground">
              <h2 className="font-heading display-tight flex items-center gap-3 text-2xl font-extrabold">
                <CalendarDays className="size-6 text-secondary" aria-hidden="true" />
                Event details
              </h2>
              <p className="mt-4 font-bold">Wednesday, September 9, 2026</p>
              <p className="text-primary-foreground/80">3:00 – 6:00 PM</p>
              <p className="mt-3 text-primary-foreground/80">
                The Salvation Army
                <br />
                104 Clover St, Holland, MI 49423
              </p>
              <div className="mt-6 space-y-2 border-t border-primary-foreground/15 pt-6 text-sm">
                <a href="mailto:RecoveryFestMI@Gmail.com" className="flex items-center gap-3 font-semibold text-secondary hover:underline">
                  <Mail className="size-4" aria-hidden="true" />
                  RecoveryFestMI@Gmail.com
                </a>
                <a href="tel:6164945545" className="flex items-center gap-3 font-semibold text-secondary hover:underline">
                  <Phone className="size-4" aria-hidden="true" />
                  (616) 494-5545
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-muted px-4 py-16 md:py-24">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="font-heading display-tight text-4xl font-extrabold text-balance md:text-5xl">
            Thank you for believing in second chances.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
            Every donation, no matter the size, makes a real difference for individuals and families affected by addiction.
            Your generosity helps us create a safe, welcoming place where hope and healing can flourish.
          </p>
        </div>
      </section>
    </div>
  )
}
