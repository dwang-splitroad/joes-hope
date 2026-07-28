import { NextResponse } from 'next/server'

/**
 * Sponsor inquiry endpoint.
 *
 * SendGrid integration is plugged in here later:
 *   1. `pnpm add @sendgrid/mail`
 *   2. Set SENDGRID_API_KEY (and optionally SPONSOR_TO_EMAIL) in env
 *   3. Replace the TODO block below with sgMail.send(...)
 */
export async function POST(request: Request) {
  let body: { name?: string; email?: string; phone?: string; message?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const name = body.name?.trim()
  const email = body.email?.trim()
  const phone = body.phone?.trim()
  const message = body.message?.trim() ?? ''

  if (!name || !email || !phone) {
    return NextResponse.json(
      { error: 'Name, email, and phone are required' },
      { status: 400 },
    )
  }

  // TODO(SendGrid): send the inquiry email here. Until then, log it so
  // submissions are visible in server logs during development.
  console.log('[sponsor inquiry]', { name, email, phone, message })

  return NextResponse.json({ ok: true })
}
