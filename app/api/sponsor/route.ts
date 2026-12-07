import { NextResponse } from "next/server"
import sgMail from "@sendgrid/mail"
import { z } from "zod"
import { site, emailBrand, fullAddress } from "@/lib/site-data"

export const runtime = "nodejs"

const ContactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(5000),
  // Honeypot — bots tend to fill hidden fields. Real users leave it blank.
  // Deliberately permissive: a filled honeypot must NOT fail validation, or the
  // error response tells the bot which field caught it. It is checked after
  // parsing and answered with a silent success instead.
  company: z.string().max(200).optional(),
})


function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export async function POST(request: Request) {
  let payload: unknown
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      { status: 400 },
    )
  }

  const parsed = ContactSchema.safeParse(payload)
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  // Silently accept honeypot hits so bots don't learn anything.
  if (parsed.data.company && parsed.data.company.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const apiKey = process.env.SENDGRID_API_KEY
  const toEmail = process.env.CONTACT_TO_EMAIL
  const fromEmail = process.env.CONTACT_FROM_EMAIL
  const fromName = process.env.CONTACT_FROM_NAME || `${site.name} Website`
  const bccEmail = process.env.CONTACT_BCC_EMAIL

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("[contact] Missing SendGrid configuration", {
      hasApiKey: Boolean(apiKey),
      hasTo: Boolean(toEmail),
      hasFrom: Boolean(fromEmail),
    })
    return NextResponse.json(
      {
        error: `Email service is not configured. Please call ${site.phone.display} instead.`,
      },
      { status: 500 },
    )
  }

  sgMail.setApiKey(apiKey)

  const { name, email, phone, message } = parsed.data

  const submittedAt = new Date().toLocaleString("en-US", {
    timeZone: "America/Indiana/Indianapolis",
    dateStyle: "medium",
    timeStyle: "short",
  })

  const subject = `New sponsorship enquiry from ${name}`

  const textBody = [
    `${site.name.toUpperCase()} — NEW SPONSORSHIP ENQUIRY`,
    "=========================================",
    "",
    `Name         : ${name}`,
    `Email        : ${email}`,
    `Phone        : ${phone || "—"}`,
    `Submitted    : ${submittedAt} ET`,
    "",
    "SPONSORSHIP DETAILS",
    "-----------------------------------------",
    message,
    "",
    "-----------------------------------------",
    "Reply to this email to respond directly.",
    `${site.name} · ${fullAddress} · ${site.phone.display}`,
  ].join("\n")

  const C = emailBrand

  // Display fonts — system stack approximating Oswald (condensed display) and Inter (humanist sans).
  const fontDisplay =
    `"Oswald", "Impact", "Haettenschweiler", "Franklin Gothic Bold", "Arial Narrow", Arial, sans-serif`
  const fontSans =
    `-apple-system, BlinkMacSystemFont, "Segoe UI", "Inter", Helvetica, Arial, sans-serif`

  const row = (label: string, value: string, monoValue = false) => `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid ${C.rule};width:140px;vertical-align:top;
                 font-family:${fontSans};font-size:10px;font-weight:700;letter-spacing:0.22em;
                 text-transform:uppercase;color:${C.muted};">${escapeHtml(label)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid ${C.rule};
                 font-family:${monoValue ? `"SFMono-Regular", Consolas, Menlo, monospace` : fontSans};
                 font-size:15px;color:${C.ink};font-weight:600;">${value}</td>
    </tr>
  `

  const emailLink = `<a href="mailto:${escapeHtml(email)}" style="color:${C.teal};text-decoration:none;border-bottom:1px solid ${C.teal};">${escapeHtml(email)}</a>`
  const phoneCell = phone
    ? `<a href="tel:${escapeHtml(phone)}" style="color:${C.teal};text-decoration:none;border-bottom:1px solid ${C.teal};">${escapeHtml(phone)}</a>`
    : `<span style="color:${C.muted};">—</span>`

  // Outlook needs table-based layout. Hard offset shadow is simulated with a stacked
  // teal panel offset behind the white card (no box-shadow — Outlook ignores it).
  const htmlBody = `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="color-scheme" content="light only" />
  <meta name="supported-color-schemes" content="light only" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
  <!-- Preheader (hidden) -->
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${C.bg};">
    New sponsorship enquiry from ${escapeHtml(name)}.
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
         style="background:${C.bg};
                background-image:linear-gradient(to right, ${C.gridLine} 1px, transparent 1px),
                                 linear-gradient(to bottom, ${C.gridLine} 1px, transparent 1px);
                background-size:32px 32px;">
    <tr><td align="center" style="padding:32px 16px;">

      <!-- Stacked offset (teal panel behind card) -->
      <table role="presentation" width="620" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;width:100%;">
        <tr>
          <td>
            <!--[if mso]>
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td>
            <![endif]-->
            <div style="position:relative;">

              <!-- Hard offset shadow plate (teal) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="background:${C.teal};margin-left:6px;margin-top:6px;">
                <tr><td style="height:6px;line-height:6px;font-size:6px;">&nbsp;</td></tr>
              </table>

              <!-- Main card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                     style="background:#ffffff;border:2px solid ${C.border};margin-top:-6px;">

                <!-- HEADER -->
                <tr>
                  <td style="background:${C.ink};padding:24px 28px;color:#ffffff;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="vertical-align:top;">
                          <div style="font-family:${fontSans};font-size:10px;font-weight:700;
                                      letter-spacing:0.3em;text-transform:uppercase;color:${C.teal};">
                            <span style="display:inline-block;width:24px;height:2px;background:${C.teal};vertical-align:middle;margin-right:8px;"></span>
                            ${escapeHtml(site.name)}
                          </div>
                          <div style="margin-top:10px;font-family:${fontDisplay};font-weight:700;
                                      font-size:30px;line-height:1;letter-spacing:0.01em;
                                      text-transform:uppercase;color:#ffffff;">
                            New Quote<br/><span style="color:${C.teal};">Request.</span>
                          </div>
                        </td>
                        <td align="right" style="vertical-align:top;width:140px;">
                          <div style="font-family:${fontSans};font-size:9px;font-weight:700;
                                      letter-spacing:0.3em;text-transform:uppercase;color:rgba(255,255,255,0.55);">
                            Form 01 / Quote
                          </div>
                          <div style="margin-top:8px;font-family:'SFMono-Regular',Consolas,Menlo,monospace;
                                      font-size:11px;color:rgba(255,255,255,0.75);">
                            ${escapeHtml(submittedAt)} ET
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- DETAILS TABLE -->
                <tr>
                  <td style="padding:24px 28px 8px 28px;background:#ffffff;">
                    <div style="font-family:${fontSans};font-size:10px;font-weight:700;
                                letter-spacing:0.25em;text-transform:uppercase;color:${C.muted};
                                padding-bottom:10px;border-bottom:2px solid ${C.ink};margin-bottom:4px;">
                      Contact / Details
                    </div>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                           style="border-collapse:collapse;">
                      ${row("01 / Name", escapeHtml(name))}
                      ${row("02 / Email", emailLink)}
                      ${row("03 / Phone", phoneCell)}
                    </table>
                  </td>
                </tr>

                <!-- MESSAGE BLOCK -->
                <tr>
                  <td style="padding:20px 28px 28px 28px;background:#ffffff;">
                    <div style="font-family:${fontSans};font-size:10px;font-weight:700;
                                letter-spacing:0.25em;text-transform:uppercase;color:${C.muted};
                                margin-bottom:10px;">
                      05 / Project Details
                    </div>
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                           style="background:${C.card};border:2px solid ${C.ink};border-left:6px solid ${C.teal};">
                      <tr>
                        <td style="padding:18px 20px;font-family:${fontSans};font-size:15px;
                                   line-height:1.55;color:${C.ink};white-space:pre-wrap;">${escapeHtml(message)}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- REPLY CTA STRIP -->
                <tr>
                  <td style="padding:0 28px 28px 28px;background:#ffffff;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"
                           style="background:${C.bg};border:2px solid ${C.ink};">
                      <tr>
                        <td style="padding:16px 20px;font-family:${fontSans};font-size:13px;color:${C.ink};">
                          <strong style="font-family:${fontDisplay};text-transform:uppercase;letter-spacing:0.08em;font-size:14px;">Reply directly</strong>
                          &nbsp;to this email to respond to ${escapeHtml(name)} — Reply-To is set to ${emailLink}.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- FOOTER -->
                <tr>
                  <td style="background:${C.ink};padding:18px 28px;color:rgba(255,255,255,0.7);
                             font-family:${fontSans};font-size:11px;letter-spacing:0.04em;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <span style="color:${C.teal};font-weight:700;letter-spacing:0.25em;text-transform:uppercase;font-size:10px;">${escapeHtml(site.name)}</span>
                          &nbsp;·&nbsp; 8419 E 400 N, Rochester, IN 46975
                        </td>
                        <td align="right" style="vertical-align:middle;">
                          <a href="tel:${site.phone.href}" style="color:#ffffff;text-decoration:none;font-weight:600;">${escapeHtml(site.phone.display)}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

              </table>
            </div>
            <!--[if mso]>
            </td></tr></table>
            <![endif]-->

            <div style="margin-top:14px;font-family:${fontSans};font-size:10px;letter-spacing:0.22em;
                        text-transform:uppercase;color:${C.muted};text-align:center;">
              Sent via ${escapeHtml(site.domain)}
            </div>
          </td>
        </tr>
      </table>

    </td></tr>
  </table>
</body>
</html>`

  try {
    await sgMail.send({
      to: toEmail,
      ...(bccEmail ? { bcc: bccEmail } : {}),
      from: { email: fromEmail, name: fromName },
      replyTo: { email, name },
      subject,
      text: textBody,
      html: htmlBody,
    })
  } catch (err: unknown) {
    const e = err as { code?: number; response?: { body?: unknown } }
    console.error("[contact] SendGrid error", {
      code: e.code,
      body: e.response?.body,
    })
    return NextResponse.json(
      { error: "We couldn't send your message. Please try again or call us." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
