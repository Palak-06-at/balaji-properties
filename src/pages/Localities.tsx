import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { PropertyCard } from '@/components/property/PropertyCard'
import { localities, getLocality } from '@/lib/localities'
import { filterProperties } from '@/lib/properties'
import { NotFound } from '@/pages/NotFound'

export function LocalitiesPage() {
  return (
    <div className="bg-ivory">
      <div className="border-b border-line bg-cream">
        <div className="shell py-14 lg:py-20">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-sand" aria-hidden="true" />
            Localities
          </p>
          <h1 className="mt-4 max-w-3xl text-[2.2rem] leading-tight sm:text-4xl lg:text-[3rem]">
            The four Ghaziabad localities we work in
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            We keep to the areas we know street by street. Pick one to see how the stock differs and what we
            handle there.
          </p>
        </div>
      </div>

      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:gap-8 lg:py-20">
        {localities.map((locality) => (
          <article key={locality.slug} className="group">
            <Link to={`/localities/${locality.slug}`} className="block">
              <div className="relative aspect-[16/10] overflow-hidden bg-beige">
                <img
                  src={locality.image}
                  alt={locality.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.04]"
                />
              </div>
              <h2 className="mt-5 font-display text-[1.7rem] leading-tight text-ink">{locality.name}</h2>
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-muted">{locality.blurb}</p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">
              {locality.propertyTypes.join(' · ')}
            </p>
            <Link
              to={`/localities/${locality.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-sage-dark"
            >
              Read about {locality.name}
              <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}

export function LocalityPage() {
  const { slug } = useParams<{ slug: string }>()
  const locality = slug ? getLocality(slug) : undefined
  if (!locality) return <NotFound />

  const listings = filterProperties({ locality: locality.slug })

  return (
    <div className="bg-ivory">
      <div className="shell py-8">
        <nav aria-label="Breadcrumb" className="text-[11px] uppercase tracking-[0.16em] text-muted">
          <Link to="/" className="transition-colors hover:text-sage-dark">
            Home
          </Link>
          <span className="mx-2 text-sand">/</span>
          <Link to="/localities" className="transition-colors hover:text-sage-dark">
            Localities
          </Link>
          <span className="mx-2 text-sand">/</span>
          <span className="text-graphite">{locality.name}</span>
        </nav>
      </div>

      <div className="shell grid gap-10 pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-16">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
            Ghaziabad, Uttar Pradesh
          </p>
          <h1 className="mt-4 text-[2.2rem] leading-tight sm:text-4xl lg:text-[3rem]">
            Property in {locality.name}
          </h1>
          <div className="mt-5 space-y-4">
            {locality.intro.map((paragraph) => (
              <p key={paragraph} className="max-w-xl text-[15px] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {locality.propertyTypes.map((type) => (
              <span key={type} className="border border-line bg-white px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-graphite">
                {type}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={`/properties?locality=${locality.slug}`}>See properties here</ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Ask a question
            </ButtonLink>
          </div>
        </div>

        <div className="aspect-[4/3] overflow-hidden bg-beige lg:aspect-[5/4]">
          <img src={locality.image} alt={locality.imageAlt} className="h-full w-full object-cover" />
        </div>
      </div>

      <div className="border-t border-line bg-cream py-14 lg:py-20">
        <div className="shell">
          <h2 className="text-[1.8rem] leading-tight sm:text-3xl">Sample listings in {locality.name}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Sample cards, not live inventory. Real listings from the office replace them.
          </p>
          {listings.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {listings.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <p className="mt-6 border border-dashed border-sand bg-white/60 p-8 text-sm text-muted">
              There is no sample card for {locality.name} yet. Ask us what is available there.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
