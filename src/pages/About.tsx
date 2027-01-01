import { ButtonLink } from '@/components/ui/Button'
import { AboutSection } from '@/components/home/AboutSection'

const steps = [
  { title: 'Tell us the requirement', body: 'Locality, budget, how many bedrooms and when you want to move. A phone call is enough.' },
  { title: 'We shortlist, not spam', body: 'Two or three properties that actually fit, with the rent, deposit and notice period stated up front.' },
  { title: 'Visit with us', body: 'We come along, so the questions about parking, water, maintenance and the owner get answered on the spot.' },
  { title: 'Paperwork and handover', body: 'Agreement, police verification and meter readings, then the keys.' },
]

export function AboutPage() {
  return (
    <div className="bg-ivory">
      <AboutSection />

      <section className="border-b border-line bg-cream py-14 lg:py-20">
        <div className="shell">
          <h2 className="text-[1.8rem] leading-tight sm:text-3xl">How a deal usually runs</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <p className="font-display text-3xl text-sand">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-sm font-medium text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="shell flex flex-col items-start justify-between gap-6 border border-line bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl text-ink">Buying, renting or selling in Ghaziabad?</h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              Tell us what you are after and we will come back with what fits.
            </p>
          </div>
          <div className="flex gap-3">
            <ButtonLink to="/properties">See properties</ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Contact us
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  )
}
