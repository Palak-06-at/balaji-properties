import { Check } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

const readiness = [
  'The property address, floor and size',
  'Photographs of each room in daylight',
  'The price you have in mind, and how firm it is',
  'Copies of the papers you already have',
]

export function SellSection() {
  return (
    <section id="sell" className="scroll-mt-24 border-b border-line bg-sage-deep py-16 text-ivory lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <p className="eyebrow flex items-center gap-3 text-ivory/70">
            <span className="h-px w-8 bg-ivory/40" aria-hidden="true" />
            For owners
          </p>
          <h2 className="mt-4 text-[1.9rem] leading-[1.15] text-ivory sm:text-4xl lg:text-[2.6rem]">
            Thinking of Selling Your Property?
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ivory/80">
            Connect with Balaji Properties and reach potential buyers across Ghaziabad. We tell you what the
            property is likely to fetch and what needs fixing before it goes out, instead of quoting a number to
            win the listing.
          </p>
          <div className="mt-8">
            <ButtonLink to="/sell" variant="onDark" size="lg">
              List Your Property
            </ButtonLink>
          </div>
        </div>

        <div className="border-t border-ivory/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-ivory/60">
            Have this ready before we talk
          </h3>
          <ul className="mt-6 space-y-4">
            {readiness.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-ivory/85">
                <Check size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-sage" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-ivory/55">
            Nothing here is a valuation. A price is only given after the property has been seen.
          </p>
        </div>
      </div>
    </section>
  )
}
