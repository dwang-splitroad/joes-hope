# joeshopefoundation.org — DNS cutover

This domain is the awkward one. It uses **SiteGround for both DNS and email**, so
cancelling the SiteGround plan before moving the zone would take down the foundation's
mail. Work in the order below.

## Current records, captured 2026-12-07

Authoritative nameservers: `ns1.siteground.net`, `ns2.siteground.net`

| Type | Host | Value |
|---|---|---|
| A | `@` | `35.202.115.95` |
| A | `www` | `35.202.115.95` |
| MX 10 | `@` | `mx10.antispam.mailspamprotection.com` |
| MX 20 | `@` | `mx20.antispam.mailspamprotection.com` |
| MX 30 | `@` | `mx30.antispam.mailspamprotection.com` |
| TXT | `@` | `v=spf1 +a +mx include:joeshopefoundation.org.spf.auto.dnssmarthost.net ~all` |
| TXT | `@` | `google-site-verification=oMfDdi1UxuUa-2btOiSLpyKWt_cqdvAzyqdnGi4LiEs` |

No AAAA. No DMARC record. No DKIM at `default._domainkey`.

## Two traps

1. **The SPF record depends on SiteGround.** `dnssmarthost.net` is SiteGround
   infrastructure, and `+a +mx` resolve against SiteGround's A and MX records. Moving the
   zone and keeping this string verbatim works only while SiteGround still answers for
   that include. Once hosting is cancelled it may stop resolving, which breaks SPF and
   starts sending the foundation's mail to spam. Decide where mail is going to live
   *before* cancelling, and rewrite SPF to match.
2. **There is no DMARC and no DKIM.** Adding SendGrid as a new sending source without
   them is workable but fragile. Prefer setting up SendGrid domain authentication, which
   issues its own CNAMEs.

## Order of operations

1. **Decide where mail lives.** Either keep SiteGround mail — in which case the hosting
   plan stays and only the web traffic moves — or migrate the mailboxes (Google
   Workspace or M365, matching the rest of the fleet) and retire SiteGround completely.
   Everything below assumes the zone moves to GoDaddy and mail is dealt with separately.
2. **Recreate the zone at GoDaddy** with every record in the table above, unchanged.
   Lower the TTL to 300 first and let the old TTL (3600) expire, so a mistake is cheap
   to undo.
3. **Change the nameservers** at the registrar to GoDaddy's. Wait for propagation.
4. **Verify mail still flows** before touching anything else — send a message to and
   from a foundation address, then confirm:
   ```
   nslookup -type=MX joeshopefoundation.org 8.8.8.8
   nslookup -type=TXT joeshopefoundation.org 8.8.8.8
   ```
   Both must match the table exactly.
5. **Add SendGrid domain authentication** and publish the CNAMEs it gives you, so
   `CONTACT_FROM_EMAIL` (`website@joeshopefoundation.org`) passes SPF and DKIM. Send a
   real sponsor enquiry through the live form and confirm it arrives — the form reports
   failures now, but only a real send proves deliverability.
6. **Point the web records at Vercel.** Replace the apex `A` and the `www` record with
   Vercel's targets from the project's Domains tab. Leave MX and TXT alone.
7. **Verify the site**, then and only then cancel SiteGround hosting:
   ```
   curl -sS -I -L https://joeshopefoundation.org   # expect Server: Vercel
   curl -sS -I -L https://www.joeshopefoundation.org
   ```

## Vercel environment variables

Set these on the project before the domain is pointed at it. Without the SendGrid keys
the form returns a 500 telling visitors to call instead — it does not fail silently, but
nobody can reach the foundation through the site.

```
NEXT_PUBLIC_SITE_URL=https://joeshopefoundation.org
SENDGRID_API_KEY=...
CONTACT_TO_EMAIL=joeshopefoundation@gmail.com
CONTACT_FROM_EMAIL=website@joeshopefoundation.org
CONTACT_FROM_NAME=Joe's Hope Foundation Website
```

`CONTACT_TO_EMAIL` is currently a Gmail address. It receives both sponsor enquiries and
newsletter signups.
