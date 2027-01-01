import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Building2, MapPin, MessageCircle, Ruler } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { inr, type Property } from '@/lib/properties'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
import { cn } from '@/lib/cn'

type PropertyCardProps = {
  property: Property
  className?: string
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const { openLeadModal } = useLeadModal()

  return (
    <article
      className={cn(
        'group flex h-full flex-col border border-line bg-white transition-all duration-500 ease-smooth hover:border-sand hover:shadow-soft',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-beige">
        <img
          src={property.image}
          alt={`${property.title} (sample listing photograph)`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]"
        />
        <span className="absolute left-0 top-0 bg-ivory/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ink">
          {property.deal === 'buy' ? 'For sale' : 'For rent'}
        </span>
        <Badge tone="sample" className="absolute right-0 top-0">
          Sample
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-[1.35rem] leading-snug text-ink">{property.title}</h3>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
          {property.localityName}, Ghaziabad
        </p>

        <dl className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-graphite">
          <div className="flex items-center gap-1.5">
            <BedDouble size={14} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
            <dt className="sr-only">Configuration</dt>
            <dd>{property.bhk} BHK</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Ruler size={14} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
            <dt className="sr-only">Area</dt>
            <dd>{property.areaSqft.toLocaleString('en-IN')} sq ft</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <Building2 size={14} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
            <dt className="sr-only">Floor</dt>
            <dd>{property.floor}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <div>
            <p className="font-display text-2xl leading-none text-ink">
              {inr(property.price)}
              {property.deal === 'rent' && <span className="text-sm text-muted"> / month</span>}
            </p>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-muted">Sample price</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                openLeadModal({
                  source: 'property-card',
                  propertySlug: property.slug,
                  propertyTitle: property.title,
                  interest: property.deal === 'rent' ? 'rent' : 'buy',
                  locality: property.locality,
                })
              }
              aria-label={`Enquire about ${property.title}`}
              title="Enquire about this property"
              className="flex h-8 w-8 items-center justify-center border border-line text-sage-dark transition-colors hover:border-sage-dark hover:bg-sage-light"
            >
              <MessageCircle size={14} strokeWidth={1.7} aria-hidden="true" />
            </button>
            <Link
              to={`/property/${property.slug}`}
              className="inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-sage-dark transition-colors hover:border-sage-dark"
            >
              View details
              <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
