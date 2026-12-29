/**
 * Business details for Balaji Properties.
 *
 * IMPORTANT: anything with `placeholder: true` is NOT a verified business fact.
 * It is written as an obvious placeholder on purpose, so the site never states
 * something the business has not confirmed. Replace the value, then set
 * `placeholder: false`, before the site goes live.
 */
export const site = {
  name: 'Balaji Properties',
  tagline: 'Property consultancy in Ghaziabad',
  city: 'Ghaziabad',
  region: 'Uttar Pradesh',
  country: 'India',
  countryCode: 'IN',
  serviceAreas: ['Vasundhara', 'Indirapuram', 'Raj Nagar Extension', 'Vaishali'],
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
  email: {
    display: 'hello@example.com',
    placeholder: true,
  },
  hours: {
    display: 'Monday to Sunday, 9:00 am to 9:00 pm',
    placeholder: true,
  },
  address: {
    lines: ['Shop number and street to be added', 'Vasundhara, Ghaziabad, Uttar Pradesh 201012'],
    placeholder: true,
  },
  map: {
    /** Paste a Google Maps embed URL here to replace the map placeholder with a live map. */
    embedUrl: '',
    placeholder: true,
  },
  socials: [] as Array<{ label: string; href: string }>,
} as const

export const placeholderNote = 'Placeholder, to be confirmed by the business.'

/** Returns a wa.me link, or null while the WhatsApp number is still a placeholder. */
export function whatsappHref(message?: string): string | null {
  if (site.whatsapp.placeholder) return null
  const suffix = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${site.whatsapp.number}${suffix}`
}
