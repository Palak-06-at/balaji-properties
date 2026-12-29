import { useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Input, Select, Textarea } from '@/components/ui/Field'
import { localities } from '@/lib/localities'
import { budgetBands, propertyTypes } from '@/lib/properties'
import { submitLead, validateLead, type LeadErrors, type LeadFields } from '@/lib/leads'

type SellFields = {
  ownerName: string
  phone: string
  locality: string
  propertyType: string
  expectedPrice: string
  details: string
  consent: boolean
}

const empty: SellFields = {
  ownerName: '',
  phone: '',
  locality: '',
  propertyType: '',
  expectedPrice: '',
  details: '',
  consent: false,
}

type State = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured'

export function SellForm() {
  const [fields, setFields] = useState<SellFields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof SellFields, string>>>({})
  const [state, setState] = useState<State>('idle')
  const [touched, setTouched] = useState(false)

  const update = <K extends keyof SellFields>(key: K, value: SellFields[K]) => {
    setFields((previous) => ({ ...previous, [key]: value }))
    if (touched) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const validate = (): Partial<Record<keyof SellFields, string>> => {
    const next: Partial<Record<keyof SellFields, string>> = {}
    if (fields.ownerName.trim().length < 2) next.ownerName = 'Please enter the owner name.'
    const base: LeadFields = {
      name: fields.ownerName,
      phone: fields.phone,
      whatsapp: '',
      interest: 'sell',
      locality: fields.locality,
      budget: fields.expectedPrice,
      requirements: fields.details,
      consent: fields.consent,
    }
    const shared = validateLead(base) as LeadErrors
    if (shared.phone) next.phone = shared.phone
    if (shared.locality) next.locality = 'Pick the area the property is in.'
    if (shared.consent) next.consent = shared.consent
    if (!fields.propertyType) next.propertyType = 'Pick the property type.'
    return next
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setTouched(true)
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setState('submitting')
    const outcome = await submitLead({
      fields: {
        name: fields.ownerName,
        phone: fields.phone,
        whatsapp: '',
        interest: 'sell',
        locality: fields.locality,
        budget: fields.expectedPrice,
        requirements: fields.details,
        consent: fields.consent,
      },
      source: 'sell-page',
      pageUrl: window.location.href,
      referrer: document.referrer,
      extra: { propertyType: fields.propertyType, form: 'sell-your-property' },
    })

    if (outcome.status === 'ok' || outcome.status === 'duplicate') setState('success')
    else if (outcome.status === 'not-configured') setState('not-configured')
    else setState('error')
  }

  if (state === 'success') {
    return (
      <div className="border border-line bg-white p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-light">
          <Check size={26} strokeWidth={1.6} className="text-sage-deep" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl text-ink">Thank you, {fields.ownerName.trim().split(' ')[0]}.</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We have your property details. Someone will call you on {fields.phone.trim()} to ask a few questions
          before any visit is arranged.
        </p>
      </div>
    )
  }

  if (state === 'not-configured' || state === 'error') {
    return (
      <div className="border border-line bg-white p-8">
        <h3 className="font-display text-2xl text-ink">That did not send</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {state === 'not-configured'
            ? 'The form is built but no lead inbox is connected yet, so nothing was stored. Please call the office instead.'
            : 'The form could not reach the server, so nothing was stored. Please call the office instead.'}
        </p>
        <Button type="button" variant="outline" className="mt-5" onClick={() => setState('idle')}>
          Try again
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Owner name" htmlFor="sell-name" required error={touched ? errors.ownerName : undefined}>
          <Input id="sell-name" value={fields.ownerName} onChange={(e) => update('ownerName', e.target.value)} />
        </Field>
        <Field label="Contact number" htmlFor="sell-phone" required error={touched ? errors.phone : undefined}>
          <Input
            id="sell-phone"
            type="tel"
            inputMode="numeric"
            value={fields.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="98765 43210"
          />
        </Field>
        <Field label="Property location" htmlFor="sell-locality" required error={touched ? errors.locality : undefined}>
          <Select id="sell-locality" value={fields.locality} onChange={(e) => update('locality', e.target.value)}>
            <option value="">Select an area</option>
            {localities.map((locality) => (
              <option key={locality.slug} value={locality.slug}>
                {locality.name}
              </option>
            ))}
            <option value="other">Other area in Ghaziabad</option>
          </Select>
        </Field>
        <Field label="Property type" htmlFor="sell-type" required error={touched ? errors.propertyType : undefined}>
          <Select id="sell-type" value={fields.propertyType} onChange={(e) => update('propertyType', e.target.value)}>
            <option value="">Select a type</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Expected selling price" htmlFor="sell-price" hint="A range is fine">
          <Select id="sell-price" value={fields.expectedPrice} onChange={(e) => update('expectedPrice', e.target.value)}>
            <option value="">Not decided</option>
            {budgetBands.buy.map((band) => (
              <option key={band.key} value={band.label}>
                {band.label}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Property details" htmlFor="sell-details" className="sm:col-span-2" hint="BHK, floor, size, age, parking">
          <Textarea
            id="sell-details"
            rows={4}
            value={fields.details}
            onChange={(e) => update('details', e.target.value)}
            placeholder="Optional, but the more we know the faster we can answer"
          />
        </Field>
      </div>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          checked={fields.consent}
          onChange={(e) => update('consent', e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#3F4B3B]"
        />
        <span>
          I agree to be contacted by phone or WhatsApp about this property.
          {touched && errors.consent && (
            <span className="mt-1 block text-red-800" role="alert">
              {errors.consent}
            </span>
          )}
        </span>
      </label>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={state === 'submitting'}>
        {state === 'submitting' ? (
          <>
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          'List Your Property'
        )}
      </Button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
        Your details are used only to discuss this property. Nothing is listed without your approval.
      </p>
    </form>
  )
}
