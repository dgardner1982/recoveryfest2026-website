'use client'

import { useState } from 'react'
import { Mail, Phone } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { subscribeToNewsletter, sendContactMessage } from '@/app/actions/email'
import { EVENT } from '@/lib/event'

type Status = { ok: boolean; text: string } | null

const fieldClass = 'h-12 rounded-xl border-border bg-background px-4 text-base'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState<Status>(null)
  const [sending, setSending] = useState(false)

  const [email, setEmail] = useState('')
  const [emailStatus, setEmailStatus] = useState<Status>(null)
  const [subscribing, setSubscribing] = useState(false)

  async function handleContact(e: React.FormEvent) {
    e.preventDefault()
    setSending(true)
    setFormStatus(null)
    const result = await sendContactMessage(form)
    if (result.success) {
      setFormStatus({ ok: true, text: result.message || 'Thank you for your message!' })
      setForm({ name: '', email: '', message: '' })
    } else {
      setFormStatus({ ok: false, text: result.error || 'Something went wrong' })
    }
    setSending(false)
  }

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    setSubscribing(true)
    setEmailStatus(null)
    const result = await subscribeToNewsletter(email)
    if (result.success) {
      setEmailStatus({ ok: true, text: result.message || 'Thank you for subscribing!' })
      setEmail('')
    } else {
      setEmailStatus({ ok: false, text: result.error || 'Something went wrong' })
    }
    setSubscribing(false)
  }

  return (
    <section id="contact" className="bg-primary px-4 py-24 text-primary-foreground md:py-32">
      <div className="container mx-auto grid max-w-6xl gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-secondary">Get involved</p>
          <h2 className="font-heading display-tight text-4xl font-extrabold text-balance md:text-6xl">
            Have a question or want to get involved?
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/80">Send us a message! We read every one.</p>

          <ul className="mt-8 space-y-3">
            <li>
              <a href={`mailto:${EVENT.email}`} className="inline-flex items-center gap-3 break-all font-semibold hover:text-secondary">
                <Mail className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                {EVENT.email}
              </a>
            </li>
            <li>
              <a href={EVENT.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-secondary">
                <Phone className="h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                {EVENT.phone}
              </a>
            </li>
          </ul>

          <div className="mt-12 rounded-[1.75rem] bg-deep p-6 md:p-8">
            <h3 className="font-heading text-2xl font-bold">Want event updates in your inbox?</h3>
            <form onSubmit={handleSubscribe} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Your email address
              </label>
              <Input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${fieldClass} flex-1 text-foreground`}
                required
                disabled={subscribing}
              />
              <button
                type="submit"
                disabled={subscribing}
                className="h-12 rounded-xl bg-secondary px-6 font-bold text-secondary-foreground transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60"
              >
                {subscribing ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
            {emailStatus && (
              <p role="status" className={`mt-3 text-sm font-medium ${emailStatus.ok ? 'text-leaf' : 'text-secondary'}`}>
                {emailStatus.text}
              </p>
            )}
          </div>
        </div>

        <form
          onSubmit={handleContact}
          className="space-y-5 rounded-[2rem] bg-card p-6 text-card-foreground shadow-2xl md:p-10 lg:col-span-7"
        >
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-bold">
              Name
            </label>
            <Input
              id="contact-name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={fieldClass}
              required
              disabled={sending}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-bold">
              Email
            </label>
            <Input
              id="contact-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={fieldClass}
              required
              disabled={sending}
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-bold">
              Message
            </label>
            <Textarea
              id="contact-message"
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="resize-none rounded-xl border-border bg-background px-4 py-3 text-base"
              required
              disabled={sending}
            />
          </div>

          {formStatus && (
            <p role="status" className={`text-sm font-semibold ${formStatus.ok ? 'text-primary' : 'text-destructive'}`}>
              {formStatus.text}
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="h-14 w-full rounded-full bg-primary text-base font-bold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}
