import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { localities } from '@/lib/localities'

export function LocalitiesSection() {
  return (
    <section id="localities" className="scroll-mt-24 border-b border-line bg-cream py-16 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Explore our localities"
          title="Four areas, one local point of contact"
          description="We work in the localities we know street by street. Pick one to see what we handle there."
        />

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {localities.map((locality) => (
            <Link key={locality.slug} to={`/localities/${locality.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                <img
                  src={locality.image}
                  alt={locality.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-[1.6rem] leading-tight text-ivory">{locality.name}</h3>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory/75">
                    {locality.propertyTypes[0]}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{locality.blurb}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-sage-dark">
                Explore properties
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
