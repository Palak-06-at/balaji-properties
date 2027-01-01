import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { LeadForm } from '@/components/leads/LeadForm'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
<<<<<<< HEAD
import { addressLines, site, whatsappHref } from '@/lib/site'
=======
import { site, whatsappHref } from '@/lib/site'
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d

export function ContactSection() {
  const { openLeadModal } = useLeadModal()
  const whatsapp = whatsappHref('Hello Balaji Properties, I would like to enquire about a property.')

  return (
    <section id="contact" className="scroll-mt-24 bg-ivory py-16 lg:py-24">
      <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Come in, call, or send the details"
            description="Tell us the locality, the budget and whether you are buying or renting, and we will come back with what actually fits."
          />

          <dl className="mt-9 space-y-5 text-sm">
            <div className="flex gap-4">
              <Phone size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Phone</dt>
                <dd className="mt-1 text-ink">
<<<<<<< HEAD
                  {site.phone.placeholder ? (
                    <>
                      {site.phone.display} <span className="text-[11px] text-muted">(placeholder)</span>
                    </>
                  ) : (
                    <a href={site.phone.href} className="transition-colors hover:text-sage-dark">
                      {site.phone.display}
                    </a>
                  )}
=======
                  {site.phone.display} <span className="text-[11px] text-muted">(placeholder)</span>
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Email</dt>
                <dd className="mt-1 text-ink">
<<<<<<< HEAD
                  {site.email.placeholder ? (
                    <>
                      {site.email.display} <span className="text-[11px] text-muted">(placeholder)</span>
                    </>
                  ) : (
                    site.email.display
                  )}
=======
                  {site.email.display} <span className="text-[11px] text-muted">(placeholder)</span>
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
                </dd>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Business hours</dt>
                <dd className="mt-1 text-ink">{site.hours.display}</dd>
              </div>
            </div>
            <div className="flex gap-4">
              <MapPin size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-sage-dark" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Office</dt>
                <dd className="mt-1 leading-relaxed text-ink">
<<<<<<< HEAD
                  {addressLines.map((line) => (
=======
                  {site.address.lines.map((line) => (
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="border border-line bg-white p-6 shadow-card sm:p-8">
          <h3 className="font-display text-2xl text-ink">Send an enquiry</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Name, number and what you are looking for. We reply during business hours.
          </p>
          <div className="mt-6">
            <LeadForm source="contact-section" compact />
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
            {whatsapp ? (
              <ButtonAnchor href={whatsapp} target="_blank" rel="noreferrer" variant="outline" size="sm">
                WhatsApp us
              </ButtonAnchor>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => openLeadModal({ source: 'contact-whatsapp' })}
              >
                WhatsApp us
              </Button>
            )}
            <p className="text-[11px] leading-relaxed text-muted">
              {whatsapp
                ? 'Opens WhatsApp with a message ready to send.'
                : 'The WhatsApp number is not set yet, so this opens the enquiry form instead.'}
            </p>
          </div>

          <div className="mt-6 border border-dashed border-sand bg-cream/60 p-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">Map placeholder</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              A Google Maps embed goes here once the office address is confirmed.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
