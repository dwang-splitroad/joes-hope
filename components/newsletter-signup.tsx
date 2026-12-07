'use client'

import { useState } from 'react'
import { site } from '@/lib/site-data'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function NewsletterSignup() {
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus('error')
        setMessage(body.error ?? `Something went wrong. Please email ${site.email}.`)
        return
      }
      form.reset()
      setStatus('sent')
      setMessage("Thanks — you're on the list.")
    } catch {
      setStatus('error')
      setMessage(`Couldn't reach the server. Please email ${site.email}.`)
    }
  }

  return (
    <div className="flex flex-col items-center">
      <p className="max-w-sm text-sm leading-relaxed text-foreground">
        Subscribe to receive our latest updates directly in your inbox!
      </p>
      <form onSubmit={handleSubmit} className="mt-5 w-full max-w-sm">
        {/* Honeypot. Hidden from people, tempting to bots. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">
            Email
          </label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="Email"
            className="w-full border border-input bg-white px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="shrink-0 rounded-[3px] bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Subscribe'}
          </button>
        </div>
        <p role="status" aria-live="polite" className="mt-2 min-h-5 text-sm">
          {status === 'sent' && <span className="text-accent">{message}</span>}
          {status === 'error' && <span className="text-destructive">{message}</span>}
        </p>
      </form>
    </div>
  )
}
