import { ArrowRight } from 'lucide-react'
import { Button, ButtonLink } from '@/components/ui/Button'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
import { SearchCard } from '@/components/home/SearchCard'
import { site } from '@/lib/site'

export function Hero() {
  const { openLeadModal } = useLeadModal()

  const focusSearch = () => {
    document.getElementById('search-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    window.setTimeout(() => document.getElementById('search-locality')?.focus(), 450)
  }

  return (
    <section className="border-b border-line bg-ivory">
      <div className="shell grid gap-10 pb-12 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch lg:gap-14 lg:pb-0 lg:pt-0">
        <div className="flex flex-col justify-center lg:py-24">
          <div className="flex items-start gap-3">
<<<<<<< HEAD
            <span className="mt-2 h-px w-8 shrink-0 bg-brick" aria-hidden="true" />
=======
            <span className="mt-2 h-px w-8 shrink-0 bg-sand" aria-hidden="true" />
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
            <p className="eyebrow text-[10px] leading-relaxed tracking-[0.2em]">
              {site.serviceAreas.map((area, index) => (
                <span key={area}>
                  <span className="whitespace-nowrap">{area}</span>
                  {index < site.serviceAreas.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </div>

          <h1 className="mt-6 text-[2.7rem] leading-[1.03] tracking-[-0.01em] sm:text-[3.4rem] lg:text-[4rem]">
            Find a Place That
            <span className="block italic text-sage-dark">Feels Like Home.</span>
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Discover the right property with trusted local real estate guidance across Ghaziabad.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/properties" size="lg">
              Explore Properties
              <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
            </ButtonLink>
            <Button type="button" variant="outline" size="lg" onClick={() => openLeadModal({ source: 'hero' })}>
              Find Your Property
            </Button>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted">
            Buying, renting or selling in Ghaziabad? Start with a conversation. No obligation.
          </p>
          <button
            type="button"
            onClick={focusSearch}
            className="mt-3 self-start text-[11px] uppercase tracking-[0.16em] text-sage-dark underline decoration-sand underline-offset-4 transition-colors hover:text-sage-deep"
          >
            Or search by locality and budget
          </button>
        </div>

        <div className="relative lg:-mr-12 xl:-mr-24">
          <div className="relative h-[300px] overflow-hidden bg-beige sm:h-[420px] lg:h-full lg:min-h-[600px]">
            <img
              src="/images/hero-living.jpg"
              alt="Sunlit living room with seating, curtains open, in a residential apartment"
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/25 to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div id="search-card" className="border-t border-line bg-cream">
        <div className="shell py-6">
          <SearchCard />
        </div>
      </div>
    </section>
  )
}
