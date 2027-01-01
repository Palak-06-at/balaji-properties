import { Handshake, MapPinned, MessageSquareText } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'

const principles = [
  {
    icon: MapPinned,
    title: 'Local, not a portal',
    body: 'Every enquiry is answered by someone who knows the society, the sector and the landlord, not by a call centre.',
  },
  {
    icon: MessageSquareText,
    title: 'Straight answers',
    body: 'The rent, the deposit, the notice period and the maintenance charge are said up front, before a visit.',
  },
  {
    icon: Handshake,
    title: 'From first call to keys',
    body: 'One person stays with the enquiry through the visit, the paperwork and the handover.',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-line bg-ivory py-16 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden bg-beige">
            <img
              src="/images/about-interior.jpg"
              alt="Bright living and dining area in a residential apartment"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden h-24 w-24 border border-sand lg:block" aria-hidden="true" />
        </div>

        <div>
          <SectionHeading
            eyebrow="About Balaji Properties"
            title="A Ghaziabad property consultancy, run on relationships"
            description="Balaji Properties works with owners and tenants across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali. Most of the business comes from people who were sent by someone we already dealt with, which is the only kind of reputation worth having in a local market."
          />

          <dl className="mt-9 space-y-6">
            {principles.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-white">
                  <Icon size={17} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
                </span>
                <div>
                  <dt className="text-sm font-medium text-ink">{title}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-muted">{body}</dd>
                </div>
              </div>
            ))}
          </dl>

          <p className="mt-8 border-l-2 border-sand pl-4 text-xs leading-relaxed text-muted">
            Years in business, team size and deal counts are deliberately not written here. They are placeholders
            until the business confirms the exact figures.
          </p>
        </div>
      </div>
    </section>
  )
}
