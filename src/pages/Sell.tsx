import { Check } from 'lucide-react'
import { SellForm } from '@/components/leads/SellForm'

const points = [
  'We see the property before quoting a price, so the number you get is one a buyer will actually pay.',
  'Photographs and a floor plan are arranged with you, not pulled from an old listing.',
  'Every enquiry that comes in is passed to you with the name and the number, so you know who saw the property.',
  'Nothing goes out with your address or number on it until you say so.',
]

export function SellPage() {
  return (
    <div className="bg-ivory">
      <div className="border-b border-line bg-cream">
        <div className="shell py-14 lg:py-20">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-sand" aria-hidden="true" />
            For owners
          </p>
          <h1 className="mt-4 max-w-2xl text-[2.2rem] leading-tight sm:text-4xl lg:text-[3rem]">
            Thinking of Selling Your Property?
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            Connect with Balaji Properties and reach potential buyers across Ghaziabad. Tell us about the property
            and we will come back with what it is likely to fetch, and what needs doing before it goes out.
          </p>
        </div>
      </div>

      <div className="shell grid gap-12 py-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
        <div>
          <h2 className="font-display text-2xl text-ink">How we work with owners</h2>
          <ul className="mt-6 space-y-4">
            {points.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
                <Check size={16} strokeWidth={1.8} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l-2 border-sand pl-4 text-xs leading-relaxed text-muted">
            No valuation is given over the phone. Nothing here is an offer or a promise of a price.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-ink">List your property</h2>
          <p className="mt-2 text-sm text-muted">Four details now, the rest on the call.</p>
          <div className="mt-6">
            <SellForm />
          </div>
        </div>
      </div>
    </div>
  )
}
