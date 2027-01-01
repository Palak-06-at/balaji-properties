import { ContactSection } from '@/components/home/ContactSection'

export function ContactPage() {
  return (
    <div className="bg-ivory">
      <div className="border-b border-line bg-cream">
        <div className="shell py-14 lg:py-16">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-sand" aria-hidden="true" />
            Contact
          </p>
          <h1 className="mt-4 text-[2.2rem] leading-tight sm:text-4xl lg:text-[3rem]">Talk to Balaji Properties</h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            Call, WhatsApp or send the form. Every enquiry is answered during business hours, and no one is added to
            a list they did not ask for.
          </p>
        </div>
      </div>
      <ContactSection />
    </div>
  )
}
