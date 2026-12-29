export type Locality = {
  slug: string
  name: string
  shortName: string
  image: string
  imageAlt: string
  blurb: string
  propertyTypes: string[]
  /** Longer copy for the locality page. Written to stay descriptive, not to claim market data. */
  intro: string[]
}

export const localities: Locality[] = [
  {
    slug: 'vasundhara',
    name: 'Vasundhara',
    shortName: 'Vasundhara',
    image: '/images/locality-vasundhara.jpg',
    imageAlt: 'Residential apartment building with balconies in Ghaziabad',
    blurb:
      'Sector-wise low-rise societies and builder floors, close to the Vasundhara–Indirapuram stretch. The area we know best and the one we deal in most.',
    propertyTypes: ['2 and 3 BHK flats', 'Builder floors', 'Independent houses'],
    intro: [
      'Vasundhara is organised by sectors, and most enquiries we get are for 2 and 3 BHK flats in the sectors closest to the Vasundhara–Indirapuram road.',
      'The stock here is a mix of society apartments and builder floors, with independent houses on the older sector plots. Tenants tend to ask for covered parking, a lift, and a society with a gate and guard.',
      'If you are renting out a flat here, the details that decide how fast it moves are the floor, the facing, the parking and whether the society allows families and bachelors.',
    ],
  },
  {
    slug: 'indirapuram',
    name: 'Indirapuram',
    shortName: 'Indirapuram',
    image: '/images/locality-indirapuram.jpg',
    imageAlt: 'High-rise apartment towers seen from a residential lawn',
    blurb:
      'Denser, more society-led stock, with a steady rental demand from families and working professionals moving into Ghaziabad.',
    propertyTypes: ['Society apartments', '2 and 3 BHK flats', 'Shops and offices'],
    intro: [
      'Indirapuram is the most society-heavy of the four areas we work in. Most of what we handle is 2 and 3 BHK apartments inside gated complexes, plus the occasional shop or office unit.',
      'Buyers here usually compare two or three societies before deciding, so a listing needs the society name, the tower, the floor and the maintenance charge to be taken seriously.',
      'Rental demand stays steady because of the schools and the metro link towards Delhi. Families renting here ask about the school distance and the parking first.',
    ],
  },
  {
    slug: 'raj-nagar-extension',
    name: 'Raj Nagar Extension',
    shortName: 'Raj Nagar Extension',
    image: '/images/locality-raj-nagar-extension.jpg',
    imageAlt: 'High-rise residential buildings in Ghaziabad against an open sky',
    blurb:
      'Newer towers and builder floors on the Ghaziabad outskirts, with a wider spread of budgets than the older sectors.',
    propertyTypes: ['New towers', 'Builder floors', 'Under-construction flats'],
    intro: [
      'Raj Nagar Extension has the newest stock of the four areas: recently built towers and builder floors, with more variation in size and budget than the older sectors.',
      'Buyers here are often first-time buyers comparing a ready flat against a project still under construction, so possession date and the builder’s record matter as much as the price.',
      'For rentals, the enquiry is usually for a 2 or 3 BHK in a tower with a lift, power backup and a covered parking space.',
    ],
  },
  {
    slug: 'vaishali',
    name: 'Vaishali',
    shortName: 'Vaishali',
    image: '/images/locality-vaishali.jpg',
    imageAlt: 'Mid-rise residential building with balconies and open sky',
    blurb:
      'Established sectors around the Vaishali metro corridor, popular with families who want to stay close to the Delhi line.',
    propertyTypes: ['2 and 3 BHK flats', 'Society apartments', 'Independent floors'],
    intro: [
      'Vaishali sits on the metro line towards Delhi, which is the main reason families ask about it. The housing is largely established society apartments and independent floors rather than new towers.',
      'Most of what we see here is resale and long-term rental. Buyers want the age of the building and the maintenance charges up front, because the older societies vary a lot.',
      'For owners letting out a flat, a fresh coat of paint and clear photographs of the parking and the building entrance make a bigger difference here than in the newer areas.',
    ],
  },
]

export function getLocality(slug: string): Locality | undefined {
  return localities.find((l) => l.slug === slug)
}
