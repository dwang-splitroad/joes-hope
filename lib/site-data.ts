/**
 * Single source of truth for Joe's Hope Foundation's details.
 *
 * The layout metadata and JSON-LD, the footer, and the notification emails sent
 * by app/api/sponsor and app/api/subscribe all read from here.
 */

export const site = {
  name: "Joe's Hope Foundation",
  shortName: "Joe's Hope",
  domain: 'joeshopefoundation.org',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://joeshopefoundation.org',

  tagline: 'A Resource for Cancer Care Assistance',
  description:
    "Joe's Hope Foundation is a non-profit organization dedicated to supporting cancer patients and their families with financial and practical assistance.",

  phone: { display: '574-201-0134', href: '+15742010134' },
  email: 'joeshopefoundation@gmail.com',

  address: {
    street: 'PO Box 182',
    city: 'Rochester',
    region: 'IN',
    postalCode: '46975',
    country: 'US',
  },

  social: {
    facebook: 'https://www.facebook.com/joeshopefoundation',
    instagram: 'https://www.instagram.com/joeshopefoundation1',
  },

  donate: {
    oneTime: 'https://donate.stripe.com/eVa7wj1Fm84je8E5kk',
    monthly: 'https://buy.stripe.com/6oEdUHbfW70f8Ok7st',
  },

  /** schema.org type. NGO is the right fit for a registered non-profit. */
  schemaType: 'NGO',

  ogImage: '/Joes-Hope.png',
} as const

/** Mirrors the :root tokens in app/globals.css so emails match the site. */
export const emailBrand = {
  ink: '#333333',
  teal: '#fe6600',
  bg: '#ffffff',
  card: '#ffffff',
  border: '#333333',
  muted: '#555555',
  rule: '#e5e5e5',
  gridLine: '#f3f3f3',
} as const

export const fullAddress =
  `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`
