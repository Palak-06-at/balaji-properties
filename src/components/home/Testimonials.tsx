import { Quote } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { SectionHeading } from '@/components/ui/SectionHeading'

const slots = [1, 2, 3]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 border-b border-line bg-cream py-16 lg:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow="Client reviews"
          title="Reviews will appear here once they are real"
          description="No review has been collected yet, so nothing is written here. When the first clients agree to be quoted, their words go in these three spaces with their permission."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {slots.map((slot) => (
            <figure key={slot} className="flex h-full flex-col border border-dashed border-sand bg-white/60 p-6">
              <div className="flex items-center justify-between">
                <Quote size={18} strokeWidth={1.4} className="text-sand" aria-hidden="true" />
                <Badge tone="neutral">Placeholder</Badge>
              </div>
              <blockquote className="mt-5 font-display text-lg italic leading-relaxed text-muted/80">
                A client review will be shown here, in the client&rsquo;s own words, once one has been given.
              </blockquote>
              <figcaption className="mt-auto pt-6 text-[10px] uppercase tracking-[0.18em] text-muted">
                Review slot {slot} of 3
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
