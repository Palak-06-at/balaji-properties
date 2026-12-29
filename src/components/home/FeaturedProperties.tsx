import { ButtonLink } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PropertyCard } from '@/components/property/PropertyCard'
import { sampleProperties } from '@/lib/properties'

export function FeaturedProperties() {
  return (
    <section id="featured" className="scroll-mt-24 border-b border-line bg-ivory py-16 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Sample listings"
          title="A look at the kind of property we handle"
          description="These cards are sample layouts, not live inventory. Each one is labelled, and they get replaced with the office's real listings as soon as the property sheet is ready."
          action={
            <ButtonLink to="/properties" variant="quiet" size="sm">
              View all properties
            </ButtonLink>
          }
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleProperties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  )
}
