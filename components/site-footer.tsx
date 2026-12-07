import { Mail, MapPin, Phone } from 'lucide-react'
import { NewsletterSignup } from '@/components/newsletter-signup'

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  )
}

export function SiteFooter() {
  return (
    <footer id="contact">
      <div className="mx-auto grid max-w-[1140px] gap-12 px-6 py-16 text-center md:grid-cols-2">
        {/* Social */}
        <div className="flex flex-col items-center">
          <p className="max-w-sm text-sm leading-relaxed text-foreground">
            Stay updated and connected by following us on Facebook &amp;
            Instagram.
          </p>
          <div className="mt-5 flex gap-4">
            <a
              href="https://www.facebook.com/joeshopefoundation"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe's Hope Foundation on Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com/joeshopefoundation1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Joe's Hope Foundation on Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity hover:opacity-90"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-semibold text-primary">Have Questions?</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-foreground">
            Reach out to us via email or phone, and we&rsquo;ll be happy to help.
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href="mailto:joeshopefoundation@gmail.com"
                className="flex items-center justify-center gap-2 text-foreground hover:text-primary"
              >
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                joeshopefoundation@gmail.com
              </a>
            </li>
            <li>
              <a
                href="tel:+15742010134"
                className="flex items-center justify-center gap-2 text-foreground hover:text-primary"
              >
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                574-201-0134
              </a>
            </li>
            <li className="flex items-center justify-center gap-2 text-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-primary" />
              PO Box 182 Rochester, IN 46975
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-[1140px] px-6 pb-16 text-center">
        <NewsletterSignup />
      </div>

      <div className="bg-black py-10 text-center">
        <p className="text-sm text-white">
          © {new Date().getFullYear()} All Rights Reserved. Joe&rsquo;s Hope
          Foundation.
        </p>
      </div>
    </footer>
  )
}
