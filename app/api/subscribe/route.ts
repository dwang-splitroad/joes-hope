import { NextResponse } from "next/server"
import sgMail from "@sendgrid/mail"
import { z } from "zod"
import { site } from "@/lib/site-data"

export const runtime = "nodejs"

/**
 * Newsletter signup.
 *
 * The WordPress site used an Elementor form with no external mailing provider,
 * so a signup only ever notified the foundation by email. This matches that
 * behaviour. If a real ESP (Mailchimp, Brevo) is adopted later, swap the send
 * below for that provider's subscribe call.
 */
const SubscribeSchema = z.object({
  email: z.string().trim().email("Valid email is required").max(200),
  // Honeypot. Permissive on purpose: a filled honeypot must not fail
  // validation, or the error response tells the bot which field caught it.
  company: z.string().max(200).optional(),
})

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  const parsed = SubscribeSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please enter a valid email address.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  // Silently accept honeypot hits so bots learn nothing.
  if (parsed.data.company && parsed.data.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const apiKey = process.env.SENDGRID_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL
  const fromName = process.env.CONTACT_FROM_NAME || `${site.name} Website`

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("[subscribe] Missing SendGrid configuration", {
      hasApiKey: Boolean(apiKey),
      hasTo: Boolean(toEmail),
      hasFrom: Boolean(fromEmail),
    })
    return NextResponse.json(
      { error: `Signup is unavailable right now. Please email ${site.email}.` },
      { status: 500 },
    )
  }

  sgMail.setApiKey(apiKey)

  const { email } = parsed.data
  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Indiana/Indianapolis",
    dateStyle: "medium",
    timeStyle: "short",
  })

  try {
    await sgMail.send({
      to: toEmail,
      from: { email: fromEmail, name: fromName },
      replyTo: { email },
      subject: `Newsletter signup: ${email}`,
      text: [
        `${site.name.toUpperCase()} — NEWSLETTER SIGNUP`,
        "",
        `Email     : ${email}`,
        `Submitted : ${submittedAt} ET`,
        "",
        "Add this address to your mailing list.",
      ].join("\n"),
    })
  } catch (error) {
    console.error("[subscribe] SendGrid send failed", error)
    return NextResponse.json(
      { error: `Couldn't complete signup. Please email ${site.email}.` },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
