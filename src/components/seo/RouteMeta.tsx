import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '@/lib/site'
import { localities } from '@/lib/localities'
import { getProperty } from '@/lib/properties'

type Meta = { title: string; description: string }

const STATIC_META: Record<string, Meta> = {
  '/': {
    title: 'Balaji Properties | Property Dealer in Vasundhara, Indirapuram and Ghaziabad',
    description:
      'Balaji Properties is a property consultancy in Ghaziabad working across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali. Flats for sale, flats for rent and owner listings.',
  },
  '/properties': {
    title: 'Flats for sale and rent in Ghaziabad | Balaji Properties',
    description:
      'Browse flats and builder floors for sale and rent in Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali, Ghaziabad. Filter by locality, budget and configuration.',
  },
  '/localities': {
    title: 'Localities we serve in Ghaziabad | Balaji Properties',
    description:
      'Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali: what each locality offers and the property Balaji Properties handles there.',
  },
  '/sell': {
    title: 'Sell your property in Ghaziabad | Balaji Properties',
    description:
      'Selling a flat, builder floor or house in Ghaziabad? Tell Balaji Properties about the property and reach buyers across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali.',
  },
  '/about': {
    title: 'About Balaji Properties | Property consultant in Ghaziabad',
    description:
      'A local property consultancy in Ghaziabad working on relationships and straight answers, across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali.',
  },
  '/contact': {
    title: 'Contact Balaji Properties | Property dealer in Ghaziabad',
    description:
      'Call, WhatsApp or send an enquiry to Balaji Properties in Ghaziabad. Tell us the locality, budget and what you are looking for.',
  },
  '/privacy': {
    title: 'Privacy policy | Balaji Properties',
    description: 'How Balaji Properties collects, uses and stores the details you send through this website.',
  },
  '/terms': {
    title: 'Terms and conditions | Balaji Properties',
    description: 'The terms that apply to this website and to enquiries sent through it.',
  },
}

function metaFor(pathname: string): Meta {
  if (STATIC_META[pathname]) return STATIC_META[pathname]

  if (pathname.startsWith('/property/')) {
    const property = getProperty(pathname.replace('/property/', ''))
    if (property) {
      return {
        title: `${property.title} | Balaji Properties`,
        description: `${property.bhk} BHK ${property.type.toLowerCase()} in ${property.localityName}, Ghaziabad. ${property.summary}`,
      }
    }
  }

  if (pathname.startsWith('/localities/')) {
    const locality = localities.find((item) => pathname === `/localities/${item.slug}`)
    if (locality) {
      return {
        title: `Property dealer in ${locality.name}, Ghaziabad | Balaji Properties`,
        description: `${locality.blurb} Balaji Properties handles ${locality.propertyTypes.join(', ').toLowerCase()} in ${locality.name}.`,
      }
    }
  }

  return {
    title: 'Page not found | Balaji Properties',
    description: 'This page could not be found.',
  }
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.appendChild(link)
  }
  link.href = href
}

const BASE_URL = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ?? ''

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  name: site.name,
  description:
    'Property consultancy in Ghaziabad working across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali.',
  areaServed: site.serviceAreas.map((area) => ({ '@type': 'Place', name: `${area}, Ghaziabad` })),
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: site.countryCode,
    // Street address, phone and hours are added once the business confirms them.
  },
}

export function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = metaFor(pathname)
    document.title = meta.title
    upsertMeta('name', 'description', meta.description)
    upsertMeta('property', 'og:title', meta.title)
    upsertMeta('property', 'og:description', meta.description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('name', 'twitter:card', 'summary_large_image')
    if (BASE_URL) {
      upsertCanonical(`${BASE_URL}${pathname}`)
      upsertMeta('property', 'og:url', `${BASE_URL}${pathname}`)
    }
  }, [pathname])

  useEffect(() => {
    const id = 'ld-localbusiness'
    if (document.getElementById(id)) return
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = id
    script.textContent = JSON.stringify(structuredData)
    document.head.appendChild(script)
  }, [])

  return null
}
