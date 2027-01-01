/**
<<<<<<< HEAD
 * Every business detail the site shows lives here, and nowhere else.
 *
 * Phone, WhatsApp, email, address, business hours and the map are all read from
 * this file, so filling them in later is one edit rather than a hunt through
 * components.
 *
 * IMPORTANT: anything still marked `placeholder: true` is NOT a confirmed
 * business fact. Placeholder values are written to look like placeholders on
 * purpose, so the site never states something the business has not confirmed.
 * Replace the value, then set `placeholder: false`.
=======
 * Business details for Balaji Properties.
 *
 * IMPORTANT: anything with `placeholder: true` is NOT a verified business fact.
 * It is written as an obvious placeholder on purpose, so the site never states
 * something the business has not confirmed. Replace the value, then set
 * `placeholder: false`, before the site goes live.
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
 */
export const site = {
  name: 'Balaji Properties',
  tagline: 'Property consultancy in Ghaziabad',
  city: 'Ghaziabad',
  region: 'Uttar Pradesh',
  country: 'India',
  countryCode: 'IN',
  serviceAreas: ['Vasundhara', 'Indirapuram', 'Raj Nagar Extension', 'Vaishali'],
<<<<<<< HEAD

  phone: {
    /** Shown on the site. */
    display: '+91 98991 88264',
    /** Used by every click-to-call link. International format, no spaces. */
    href: 'tel:+919899188264',
    placeholder: false,
  },

  whatsapp: {
    display: '+91 98991 88264',
    /** Digits only, with country code. Used by every wa.me link. */
    number: '919899188264',
    placeholder: false,
  },

=======
  phone: {
    display: '+91 00000 00000',
    href: 'tel:+910000000000',
    placeholder: true,
  },
  whatsapp: {
    display: '+91 00000 00000',
    number: '910000000000',
    placeholder: true,
  },
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
  email: {
    display: 'hello@example.com',
    placeholder: true,
  },
<<<<<<< HEAD

=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
  hours: {
    display: 'Monday to Sunday, 9:00 am to 9:00 pm',
    placeholder: true,
  },
<<<<<<< HEAD

  address: {
    line1: '2b/666',
    area: 'Vasundhara',
    /** Street or landmark. Still unknown, so it is shown as a placeholder. */
    landmark: '[Landmark to be added]',
    city: 'Ghaziabad',
    state: 'Uttar Pradesh',
    /** Pin code. Still unknown, so it is shown as a placeholder. */
    pin: '[PIN code to be added]',
    /** true while any part above is still a placeholder. */
    placeholder: true,
  },

=======
  address: {
    lines: ['Shop number and street to be added', 'Vasundhara, Ghaziabad, Uttar Pradesh 201012'],
    placeholder: true,
  },
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
  map: {
    /** Paste a Google Maps embed URL here to replace the map placeholder with a live map. */
    embedUrl: '',
    placeholder: true,
  },
<<<<<<< HEAD

  socials: [] as Array<{ label: string; href: string }>,
} as const

/** The office address as it should be printed. Derived from `site.address`. */
export const addressLines: string[] = [
  `${site.address.line1}, ${site.address.area}`,
  site.address.landmark,
  `${site.address.city}, ${site.address.state} ${site.address.pin}`,
]

/**
 * Everything still waiting on the business. Used by the README and the
 * handover list, so nobody has to hunt for what is unfinished.
 */
export const openPlaceholders: Array<{ label: string; value: string }> = [
  site.phone.placeholder && { label: 'Phone number', value: site.phone.display },
  site.whatsapp.placeholder && { label: 'WhatsApp number', value: site.whatsapp.display },
  site.email.placeholder && { label: 'Email address', value: site.email.display },
  site.hours.placeholder && { label: 'Business hours', value: site.hours.display },
  site.address.placeholder && {
    label: 'Address landmark and pin code',
    value: `${site.address.landmark}, ${site.address.pin}`,
  },
  site.map.placeholder && { label: 'Google Maps embed', value: 'Not set, so the map area says so' },
].filter(Boolean) as Array<{ label: string; value: string }>

=======
  socials: [] as Array<{ label: string; href: string }>,
} as const

>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
export const placeholderNote = 'Placeholder, to be confirmed by the business.'

/** Returns a wa.me link, or null while the WhatsApp number is still a placeholder. */
export function whatsappHref(message?: string): string | null {
  if (site.whatsapp.placeholder) return null
  const suffix = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp.number}${suffix}`
}
