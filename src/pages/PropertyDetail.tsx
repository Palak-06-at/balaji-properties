import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Bath, BedDouble, Building2, Check, MapPin, Ruler, Sofa } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
import { getProperty, priceLabel } from '@/lib/properties'
import { WhatsAppButton } from '@/components/leads/WhatsAppButton'
import { NotFound } from '@/pages/NotFound'

export function PropertyDetailPage() {
  const { openLeadModal } = useLeadModal()
  const { slug } = useParams<{ slug: string }>()
  const property = slug ? getProperty(slug) : undefined

  if (!property) return <NotFound />

  const facts = [
    { icon: BedDouble, label: 'Configuration', value: `${property.bhk} BHK` },
    { icon: Bath, label: 'Bathrooms', value: String(property.bathrooms) },
    { icon: Ruler, label: 'Covered area', value: `${property.areaSqft.toLocaleString('en-IN')} sq ft` },
    { icon: Building2, label: 'Floor', value: property.floor },
    { icon: Sofa, label: 'Furnishing', value: property.furnishing },
    { icon: MapPin, label: 'Locality', value: property.localityName },
  ]

  return (
    <div className="bg-ivory">
      <div className="shell py-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-sage-dark">
            Home
          </Link>
          <span className="mx-2 text-sand">/</span>
          <Link to="/properties" className="transition-colors hover:text-sage-dark">
            Properties
          </Link>
          <span className="mx-2 text-sand">/</span>
          <span className="text-graphite">Sample listing</span>
        </nav>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge tone="sample">Sample listing</Badge>
          <p className="text-xs leading-relaxed text-muted">
            This is not a live property. It shows how a real listing will be presented.
          </p>
        </div>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div>
            <div className="aspect-[16/10] overflow-hidden bg-beige">
              <img
                src={property.image}
                alt={`${property.title} (sample listing photograph)`}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {property.gallery.slice(1).map((image) => (
                <div key={image} className="aspect-[4/3] overflow-hidden bg-beige">
                  <img src={image} alt="Sample interior photograph" loading="lazy" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>

            <h1 className="mt-10 text-[2rem] leading-tight sm:text-[2.4rem]">{property.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
              {property.localityName}, Ghaziabad, Uttar Pradesh
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-white p-4">
                  <dt className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                    <Icon size={13} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <h2 className="font-display text-2xl text-ink">About this listing</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">{property.summary}</p>
            </div>

            <div className="mt-8">
              <h2 className="font-display text-2xl text-ink">Highlights</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-graphite">
                    <Check size={15} strokeWidth={1.8} className="text-sage-dark" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-white p-6 shadow-card">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                {property.deal === 'buy' ? 'Sample asking price' : 'Sample monthly rent'}
              </p>
              <p className="mt-2 font-display text-3xl text-ink">{priceLabel(property)}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                A sample figure, used to show the layout. Real prices come from the owner.
              </p>

              <Button
                type="button"
                size="md"
                className="mt-6 w-full"
                onClick={() =>
                  openLeadModal({
                    source: 'property-detail',
                    propertySlug: property.slug,
                    propertyTitle: property.title,
                    interest: property.deal === 'rent' ? 'rent' : 'buy',
                    locality: property.locality,
                  })
                }
              >
                Enquire about this property
              </Button>
              <Button
                type="button"
                variant="outline"
                size="md"
                className="mt-3 w-full"
                onClick={() =>
                  openLeadModal({
                    source: 'site-visit',
                    propertySlug: property.slug,
                    propertyTitle: property.title,
                    interest: property.deal === 'rent' ? 'rent' : 'buy',
                    locality: property.locality,
                    siteVisit: true,
                  })
                }
              >
                Request a site visit
              </Button>
              <WhatsAppButton
                className="mt-3 w-full"
                variant="quiet"
                size="md"
                label="Ask on WhatsApp"
                message={`Hello Balaji Properties, I would like to know more about "${property.title}" in ${property.localityName}, Ghaziabad, listed on your website.`}
                fallback={{
                  source: 'property-whatsapp',
                  propertySlug: property.slug,
                  propertyTitle: property.title,
                  interest: property.deal === 'rent' ? 'rent' : 'buy',
                  locality: property.locality,
                }}
              />
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                WhatsApp opens with the message written for you. You still press send there.
              </p>
              <Link
                to="/properties"
                className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-sage-dark"
              >
                <ArrowLeft size={13} strokeWidth={1.8} aria-hidden="true" />
                Back to all properties
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
