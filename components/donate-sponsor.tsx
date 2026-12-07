'use client'

import { useState } from 'react'
import { site } from '@/lib/site-data'

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export function DonateSponsor() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/sponsor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setErrorMessage(
          body.error ?? `Something went wrong. Please email ${site.email}.`,
        )
        setStatus('error')
        return
      }
      setStatus('sent')
      form.reset()
    } catch {
      setErrorMessage(
        `Couldn't reach the server. Please email ${site.email}.`,
      )
      setStatus('error')
    }
  }

  const inputClasses =
    'w-full border border-input bg-white px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40'

  return (
    <section id="donate" className="mx-auto max-w-[1140px] px-6 py-20 text-center md:py-28">
      <h2 className="text-4xl font-semibold tracking-tight text-primary md:text-[65px] md:leading-[1.2]">
        DONATE
      </h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground">
        Your generous donations enable us to offer vital assistance to those in
        need. Choose a one-time donation or subscribe to ongoing support.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <a
          href="https://donate.stripe.com/eVa7wj1Fm84je8E5kk"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-accent px-[35px] py-[15px] text-sm text-accent-foreground transition-opacity hover:opacity-90"
        >
          Donate One-Time
        </a>
        <a
          href="https://buy.stripe.com/6oEdUHbfW70f8Ok7st"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-accent px-[35px] py-[15px] text-sm text-accent-foreground transition-opacity hover:opacity-90"
        >
          Donate Monthly
        </a>
      </div>

      <h2 className="mt-24 text-2xl font-medium tracking-tight text-black md:text-[28px]">
        BECOME A SPONSOR
      </h2>
      <p className="mx-auto mt-4 max-w-xl leading-relaxed text-foreground">
        Interested in becoming a sponsor or partnering with us? Fill out the
        form below, and we&rsquo;ll get in touch with you.
      </p>

      <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-[750px] space-y-5 text-left">
        {/* Honeypot. Hidden from people, tempting to bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div>
          <label htmlFor="sponsor-name" className="mb-1 block text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="sponsor-name"
            name="name"
            type="text"
            required
            placeholder="Name"
            className={inputClasses}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="sponsor-email" className="mb-1 block text-sm font-medium text-foreground">
              Email
            </label>
            <input
              id="sponsor-email"
              name="email"
              type="email"
              required
              placeholder="Email"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="sponsor-phone" className="mb-1 block text-sm font-medium text-foreground">
              Phone
            </label>
            <input
              id="sponsor-phone"
              name="phone"
              type="tel"
              required
              placeholder="Contact Number"
              className={inputClasses}
            />
          </div>
        </div>
        <div>
          <label htmlFor="sponsor-message" className="mb-1 block text-sm font-medium text-foreground">
            Message
          </label>
          <textarea
            id="sponsor-message"
            name="message"
            rows={5}
            placeholder="Enter more details about your sponsorship inquiry"
            className={`${inputClasses} resize-none`}
          />
        </div>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="w-full rounded-[3px] bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
        <p role="status" aria-live="polite" className="min-h-5 text-sm">
          {status === 'sent' && (
            <span className="text-accent">
              Thank you! Your message has been sent — we&rsquo;ll be in touch soon.
            </span>
          )}
          {status === 'error' && (
            <span className="text-destructive">{errorMessage}</span>
          )}
        </p>
      </form>
    </section>
  )
}
