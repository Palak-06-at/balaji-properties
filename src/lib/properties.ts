import { localities } from './localities'

export type Deal = 'buy' | 'rent'
export type PropertyType = 'Apartment' | 'Builder Floor' | 'Independent House' | 'Villa' | 'Commercial'
export type Furnishing = 'Unfurnished' | 'Semi-furnished' | 'Furnished'

export type Property = {
  id: string
  slug: string
  title: string
  deal: Deal
  type: PropertyType
  locality: string
  localityName: string
  bhk: number | null
  bathrooms: number
  areaSqft: number
  price: number
  floor: string
  furnishing: Furnishing
  image: string
  gallery: string[]
  summary: string
  highlights: string[]
  /** Every listing in this file is a sample. The UI shows that, in words, on every card. */
  isSample: true
}

export const propertyTypes: PropertyType[] = [
  'Apartment',
  'Builder Floor',
  'Independent House',
  'Villa',
  'Commercial',
]

export const budgetBands: Record<Deal, Array<{ key: string; label: string; min: number; max: number }>> = {
  buy: [
    { key: 'buy-under-40', label: 'Under ₹40 lakh', min: 0, max: 4_000_000 },
    { key: 'buy-40-60', label: '₹40 lakh to ₹60 lakh', min: 4_000_000, max: 6_000_000 },
    { key: 'buy-60-80', label: '₹60 lakh to ₹80 lakh', min: 6_000_000, max: 8_000_000 },
    { key: 'buy-80-100', label: '₹80 lakh to ₹1 crore', min: 8_000_000, max: 10_000_000 },
    { key: 'buy-above-1cr', label: 'Above ₹1 crore', min: 10_000_000, max: Number.POSITIVE_INFINITY },
  ],
  rent: [
    { key: 'rent-under-12', label: 'Under ₹12,000 a month', min: 0, max: 12_000 },
    { key: 'rent-12-18', label: '₹12,000 to ₹18,000 a month', min: 12_000, max: 18_000 },
    { key: 'rent-18-25', label: '₹18,000 to ₹25,000 a month', min: 18_000, max: 25_000 },
    { key: 'rent-25-40', label: '₹25,000 to ₹40,000 a month', min: 25_000, max: 40_000 },
    { key: 'rent-above-40', label: 'Above ₹40,000 a month', min: 40_000, max: Number.POSITIVE_INFINITY },
  ],
}

const l = (slug: string) => localities.find((x) => x.slug === slug)!

export const sampleProperties: Property[] = [
  {
    id: 'bp-001',
    slug: '3-bhk-apartment-vasundhara-rent-sample',
    title: '3 BHK apartment in a gated society, Vasundhara',
    deal: 'rent',
    type: 'Apartment',
    locality: 'vasundhara',
    localityName: l('vasundhara').name,
    bhk: 3,
    bathrooms: 3,
    areaSqft: 1450,
    price: 22_000,
    floor: '3rd of 8',
    furnishing: 'Semi-furnished',
    image: '/images/property-1.jpg',
    gallery: ['/images/property-1.jpg', '/images/property-3.jpg', '/images/property-5.jpg'],
    summary:
      'A semi-furnished three-bedroom in a gated society, with a covered parking space and a lift. Sample listing used to show the card layout.',
    highlights: ['Covered parking', 'Society with guard and lift', 'Modular kitchen', 'Two balconies'],
    isSample: true,
  },
  {
    id: 'bp-002',
    slug: '2-bhk-apartment-indirapuram-buy-sample',
    title: '2 BHK apartment with a wide living room, Indirapuram',
    deal: 'buy',
    type: 'Apartment',
    locality: 'indirapuram',
    localityName: l('indirapuram').name,
    bhk: 2,
    bathrooms: 2,
    areaSqft: 1050,
    price: 5_800_000,
    floor: '5th of 12',
    furnishing: 'Unfurnished',
    image: '/images/property-2.jpg',
    gallery: ['/images/property-2.jpg', '/images/property-9.jpg', '/images/property-6.jpg'],
    summary:
      'A two-bedroom in a mid-rise society with a large living room and windows on two sides. Sample listing.',
    highlights: ['Corner unit', 'Two-side ventilation', 'Society parking', 'Close to schools'],
    isSample: true,
  },
  {
    id: 'bp-003',
    slug: '3-bhk-builder-floor-raj-nagar-extension-buy-sample',
    title: '3 BHK builder floor with a terrace, Raj Nagar Extension',
    deal: 'buy',
    type: 'Builder Floor',
    locality: 'raj-nagar-extension',
    localityName: l('raj-nagar-extension').name,
    bhk: 3,
    bathrooms: 3,
    areaSqft: 1600,
    price: 7_200_000,
    floor: 'Top floor of 4',
    furnishing: 'Unfurnished',
    image: '/images/property-3.jpg',
    gallery: ['/images/property-3.jpg', '/images/property-11.jpg', '/images/property-8.jpg'],
    summary:
      'A top-floor builder floor with exclusive terrace rights and a covered stilt parking. Sample listing.',
    highlights: ['Exclusive terrace', 'Stilt parking', 'Three-side open', 'Separate electricity meter'],
    isSample: true,
  },
  {
    id: 'bp-004',
    slug: '2-bhk-apartment-vaishali-rent-sample',
    title: '2 BHK apartment near the Vaishali metro, Vaishali',
    deal: 'rent',
    type: 'Apartment',
    locality: 'vaishali',
    localityName: l('vaishali').name,
    bhk: 2,
    bathrooms: 2,
    areaSqft: 1000,
    price: 16_500,
    floor: '2nd of 6',
    furnishing: 'Furnished',
    image: '/images/property-4.jpg',
    gallery: ['/images/property-4.jpg', '/images/property-7.jpg', '/images/property-2.jpg'],
    summary:
      'A furnished two-bedroom within walking distance of the metro, with a sofa, beds and wardrobes in place. Sample listing.',
    highlights: ['Furnished', 'Walk to metro', 'Lift and power backup', 'Family or working professionals'],
    isSample: true,
  },
  {
    id: 'bp-005',
    slug: '4-bhk-apartment-vasundhara-buy-sample',
    title: '4 BHK apartment in a premium society, Vasundhara',
    deal: 'buy',
    type: 'Apartment',
    locality: 'vasundhara',
    localityName: l('vasundhara').name,
    bhk: 4,
    bathrooms: 4,
    areaSqft: 2200,
    price: 14_500_000,
    floor: '7th of 14',
    furnishing: 'Semi-furnished',
    image: '/images/property-5.jpg',
    gallery: ['/images/property-5.jpg', '/images/property-1.jpg', '/images/property-10.jpg'],
    summary:
      'A four-bedroom in one of the larger societies, with two covered parkings and a servant room. Sample listing.',
    highlights: ['Two covered parkings', 'Servant room', 'Clubhouse access', 'High floor'],
    isSample: true,
  },
  {
    id: 'bp-006',
    slug: '1-bhk-builder-floor-indirapuram-rent-sample',
    title: '1 BHK builder floor for a single tenant, Indirapuram',
    deal: 'rent',
    type: 'Builder Floor',
    locality: 'indirapuram',
    localityName: l('indirapuram').name,
    bhk: 1,
    bathrooms: 1,
    areaSqft: 550,
    price: 11_000,
    floor: '1st of 3',
    furnishing: 'Semi-furnished',
    image: '/images/property-6.jpg',
    gallery: ['/images/property-6.jpg', '/images/property-4.jpg', '/images/property-3.jpg'],
    summary:
      'A compact one-bedroom floor with a separate entrance, suited to a single working tenant. Sample listing.',
    highlights: ['Separate entrance', 'Independent kitchen', 'Two-wheeler parking', 'No society charges'],
    isSample: true,
  },
  {
    id: 'bp-007',
    slug: '3-bhk-apartment-raj-nagar-extension-rent-sample',
    title: '3 BHK apartment in a new tower, Raj Nagar Extension',
    deal: 'rent',
    type: 'Apartment',
    locality: 'raj-nagar-extension',
    localityName: l('raj-nagar-extension').name,
    bhk: 3,
    bathrooms: 3,
    areaSqft: 1380,
    price: 18_000,
    floor: '9th of 18',
    furnishing: 'Unfurnished',
    image: '/images/property-7.jpg',
    gallery: ['/images/property-7.jpg', '/images/property-9.jpg', '/images/property-11.jpg'],
    summary:
      'A three-bedroom in a recently completed tower with a lift, power backup and a park inside the complex. Sample listing.',
    highlights: ['New tower', 'Power backup', 'Park in complex', 'Covered parking'],
    isSample: true,
  },
  {
    id: 'bp-008',
    slug: '2-bhk-apartment-vasundhara-buy-sample',
    title: '2 BHK apartment in an older society, Vasundhara',
    deal: 'buy',
    type: 'Apartment',
    locality: 'vasundhara',
    localityName: l('vasundhara').name,
    bhk: 2,
    bathrooms: 2,
    areaSqft: 1150,
    price: 4_900_000,
    floor: '4th of 6',
    furnishing: 'Unfurnished',
    image: '/images/property-8.jpg',
    gallery: ['/images/property-8.jpg', '/images/property-10.jpg', '/images/property-2.jpg'],
    summary:
      'A two-bedroom in an established society, with a renovated kitchen and a low maintenance charge. Sample listing.',
    highlights: ['Renovated kitchen', 'Low maintenance', 'Lift', 'Ready to move'],
    isSample: true,
  },
]

export const inr = (value: number): string =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)

export function priceLabel(property: Property): string {
  return property.deal === 'rent' ? `${inr(property.price)} / month` : inr(property.price)
}

export function getProperty(slug: string): Property | undefined {
  return sampleProperties.find((p) => p.slug === slug)
}

export type PropertyQuery = {
  deal?: Deal | ''
  locality?: string
  type?: PropertyType | ''
  budget?: string
  bhk?: string
}

export function filterProperties(query: PropertyQuery): Property[] {
  const { deal, locality, type, budget, bhk } = query
  const band = deal && budget ? budgetBands[deal].find((b) => b.key === budget) : undefined

  return sampleProperties.filter((p) => {
    if (deal && p.deal !== deal) return false
    if (locality && p.locality !== locality) return false
    if (type && p.type !== type) return false
    if (bhk && String(p.bhk ?? '') !== bhk) return false
    if (band && (p.price < band.min || p.price >= band.max)) return false
    return true
  })
}
