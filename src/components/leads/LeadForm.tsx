import { useId, useMemo, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { Button, ButtonAnchor } from '@/components/ui/Button'
import { Field, Input, Select, Textarea } from '@/components/ui/Field'
import { localities } from '@/lib/localities'
import { budgetBands } from '@/lib/properties'
import { site } from '@/lib/site'
import {
  emptyLead,
  interestLabels,
  leadWhatsAppHref,
  leadsEndpointConfigured,
  markSubmitted,
  submitLead,
  validateLead,
  type Interest,
  type LeadErrors,
  type LeadFields,
  type LeadSubmission,
} from '@/lib/leads'
import { cn } from '@/lib/cn'

type LeadFormProps = {
  source: string
  propertySlug?: string
  propertyTitle?: string
  initialInterest?: Interest | ''
  initialLocality?: string
  siteVisit?: boolean
  compact?: boolean
  onDone?: () => void
}

type FormState = 'idle' | 'handoff' | 'blocked' | 'unavailable'

export function LeadForm({
  source,
  propertySlug,
  propertyTitle,
  initialInterest = '',
  initialLocality = '',
  siteVisit = false,
  compact = false,
  onDone,
}: LeadFormProps) {
  const uid = useId()
  const [fields, setFields] = useState<LeadFields>({
    ...emptyLead,
    interest: initialInterest,
    locality: initialLocality,
  })
  const [errors, setErrors] = useState<LeadErrors>({})
  const [state, setState] = useState<FormState>('idle')
  const [whatsappLink, setWhatsappLink] = useState('')
  const [touched, setTouched] = useState(false)

  const budgetOptions = useMemo(() => {
    if (fields.interest === 'rent') return budgetBands.rent
    return budgetBands.buy
  }, [fields.interest])

  const update = <K extends keyof LeadFields>(key: K, value: LeadFields[K]) => {
    setFields((previous) => ({ ...previous, [key]: value }))
    if (touched) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    const nextErrors = validateLead(fields)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }

    const submission: LeadSubmission = {
      fields,
      source,
      propertySlug,
      propertyTitle,
      wantsSiteVisit: siteVisit,
      pageUrl: window.location.href,
      referrer: document.referrer,
    }

    // The lead travels as a WhatsApp message the owner can reply to. If a lead
    // table is configured, a copy is stored too, but delivery never depends on it.
    markSubmitted(submission)
    if (leadsEndpointConfigured) void submitLead(submission)

    const href = leadWhatsAppHref(submission)
    if (!href) {
      setState('unavailable')
      return
    }

    setWhatsappLink(href)
    const opened = window.open(href, '_blank')
    if (opened) opened.opener = null
    setState(opened ? 'handoff' : 'blocked')
  }

  if (state === 'handoff' || state === 'blocked') {
    const blocked = state === 'blocked'
    return (
      <div className="flex h-full flex-col justify-center py-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-light">
          <MessageCircle size={22} strokeWidth={1.6} className="text-sage-deep" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-[1.7rem] leading-tight text-ink">
          {blocked ? 'One tap left' : `Almost done, ${fields.name.trim().split(' ')[0]}`}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {blocked
            ? 'Your browser blocked the new tab, so WhatsApp did not open. Your enquiry is written and waiting; open it below and press send.'
            : 'Your enquiry is written and WhatsApp should now be open. Press send inside WhatsApp and it reaches us.'}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Nothing is sent until you press send, and the reply comes back in the same chat.
        </p>

        <div className="mt-6 space-y-3">
          <ButtonAnchor
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            size="lg"
            className="w-full"
          >
            <MessageCircle size={15} strokeWidth={1.7} aria-hidden="true" />
            {blocked ? 'Open WhatsApp' : 'Open WhatsApp again'}
          </ButtonAnchor>
          <ButtonAnchor href={site.phone.href} variant="outline" size="md" className="w-full">
            <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
            Call {site.phone.display}
          </ButtonAnchor>
        </div>

        {onDone && (
          <div className="mt-6">
            <Button type="button" variant="quiet" onClick={onDone}>
              Close
            </Button>
          </div>
        )}
      </div>
    )
  }

  if (state === 'unavailable') {
    return (
      <div className="flex h-full flex-col justify-center py-6">
        <h3 className="font-display text-[1.7rem] leading-tight text-ink">WhatsApp is not set up yet</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The enquiry cannot be handed to WhatsApp because no number is configured. Rather than pretend it worked,
          here is the direct route.
        </p>
        <div className="mt-6 space-y-3">
          <ButtonAnchor href={site.phone.href} variant="outline" className="w-full">
            <Phone size={15} strokeWidth={1.7} aria-hidden="true" />
            Call {site.phone.display}
          </ButtonAnchor>
          <Button
            type="button"
            variant="quiet"
            onClick={() => {
              setState('idle')
              setTouched(false)
            }}
          >
            Back to the form
          </Button>
        </div>
      </div>
    )
  }

  const showError = (key: keyof LeadFields) => (touched ? errors[key] : undefined)

  return (
    <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col">
      {siteVisit && (
        <p className="mb-4 border border-sage/40 bg-sage-light px-4 py-3 text-xs leading-relaxed text-sage-deep">
          Site visit requested{propertyTitle ? ` for ${propertyTitle}` : ''}. Add your number and we will call to fix
          a time.
        </p>
      )}

      <div className={cn('grid gap-4', compact ? 'grid-cols-1' : 'sm:grid-cols-2')}>
        <Field label="Full name" htmlFor={`${uid}-name`} required error={showError('name')} className="col-span-full">
          <Input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={Boolean(showError('name'))}
            placeholder="Your name"
          />
        </Field>

        <Field label="Mobile number" htmlFor={`${uid}-phone`} required error={showError('phone')}>
          <Input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={Boolean(showError('phone'))}
            placeholder="98765 43210"
          />
        </Field>

        <Field
          label="WhatsApp number"
          htmlFor={`${uid}-whatsapp`}
          error={showError('whatsapp')}
          hint="Only if it is different"
        >
          <Input
            id={`${uid}-whatsapp`}
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            value={fields.whatsapp}
            onChange={(e) => update('whatsapp', e.target.value)}
            aria-invalid={Boolean(showError('whatsapp'))}
            placeholder="Optional"
          />
        </Field>

        <fieldset className="col-span-full">
          <legend className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
            I am interested in <span className="text-sage-dark">*</span>
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-2" id={`${uid}-interest`}>
            {(Object.keys(interestLabels) as Interest[]).map((key) => (
              <label
                key={key}
                className={cn(
                  'flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-xs transition-colors',
                  fields.interest === key
                    ? 'border-sage-dark bg-sage-light text-sage-deep'
                    : 'border-line bg-white text-graphite hover:border-sand',
                )}
              >
                <input
                  type="radio"
                  name="interest"
                  value={key}
                  checked={fields.interest === key}
                  onChange={() => update('interest', key)}
                  className="sr-only"
                />
                <span
                  className={cn(
                    'flex h-3.5 w-3.5 items-center justify-center rounded-full border',
                    fields.interest === key ? 'border-sage-deep' : 'border-sand',
                  )}
                  aria-hidden="true"
                >
                  {fields.interest === key && <span className="h-1.5 w-1.5 rounded-full bg-sage-deep" />}
                </span>
                {interestLabels[key]}
              </label>
            ))}
          </div>
          {showError('interest') && (
            <p className="mt-2 text-xs text-red-800" role="alert">
              {showError('interest')}
            </p>
          )}
        </fieldset>

        <Field label="Preferred location" htmlFor={`${uid}-locality`} required error={showError('locality')}>
          <Select
            id={`${uid}-locality`}
            name="locality"
            value={fields.locality}
            onChange={(e) => update('locality', e.target.value)}
            aria-invalid={Boolean(showError('locality'))}
          >
            <option value="">Select an area</option>
            {localities.map((locality) => (
              <option key={locality.slug} value={locality.slug}>
                {locality.name}
              </option>
            ))}
            <option value="other">Other area in Ghaziabad</option>
          </Select>
        </Field>

        <Field
          label={fields.interest === 'sell' ? 'Expected price' : 'Approximate budget'}
          htmlFor={`${uid}-budget`}
          hint="A range is fine"
        >
          <Select
            id={`${uid}-budget`}
            name="budget"
            value={fields.budget}
            onChange={(e) => update('budget', e.target.value)}
          >
            <option value="">Not decided</option>
            {budgetOptions.map((band) => (
              <option key={band.key} value={band.label}>
                {band.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          label="Anything else"
          htmlFor={`${uid}-requirements`}
          error={showError('requirements')}
          className="col-span-full"
          hint="BHK, floor, parking, when you want to move"
        >
          <Textarea
            id={`${uid}-requirements`}
            name="requirements"
            rows={3}
            value={fields.requirements}
            onChange={(e) => update('requirements', e.target.value)}
            aria-invalid={Boolean(showError('requirements'))}
            placeholder="Optional"
          />
        </Field>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          checked={fields.consent}
          onChange={(e) => update('consent', e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#3F4B3B]"
          aria-invalid={Boolean(showError('consent'))}
        />
        <span>
          I agree to be contacted by phone or WhatsApp about this enquiry.
          {showError('consent') && (
            <span className="mt-1 block text-red-800" role="alert">
              {showError('consent')}
            </span>
          )}
        </span>
      </label>

      <div className="mt-6">
        <Button type="submit" size="lg" className="w-full">
          Get a Free Property Consultation
        </Button>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          Opens WhatsApp with your enquiry written out. You press send, so the message comes from your number and
          the reply lands in the same chat.
        </p>
      </div>
    </form>
  )
}
