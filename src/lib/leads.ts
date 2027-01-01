import { insertLead, supabaseConfigured } from '@/lib/supabase'
<<<<<<< HEAD
import { localities } from '@/lib/localities'
import { site } from '@/lib/site'
=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d

export type Interest = 'buy' | 'rent' | 'sell' | 'commercial'

export const interestLabels: Record<Interest, string> = {
  buy: 'Buying a property',
  rent: 'Renting a property',
  sell: 'Selling a property',
  commercial: 'Commercial property',
}

export type LeadFields = {
  name: string
  phone: string
  whatsapp: string
  interest: Interest | ''
  locality: string
  budget: string
  requirements: string
  consent: boolean
}

export type LeadErrors = Partial<Record<keyof LeadFields, string>>

export const emptyLead: LeadFields = {
  name: '',
  phone: '',
  whatsapp: '',
  interest: '',
  locality: '',
  budget: '',
  requirements: '',
  consent: false,
}

/** Digits only, with the Indian country code and any leading zero removed. */
export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (digits.length > 10 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

export function isValidIndianMobile(value: string): boolean {
  const digits = normalizePhone(value)
  return /^[6-9]\d{9}$/.test(digits)
}

export function validateLead(fields: LeadFields): LeadErrors {
  const errors: LeadErrors = {}

  const name = fields.name.trim()
  if (name.length < 2) errors.name = 'Please enter your name.'
  else if (name.length > 80) errors.name = 'That name is too long.'

  if (!fields.phone.trim()) errors.phone = 'A mobile number is needed so we can call you back.'
  else if (!isValidIndianMobile(fields.phone))
    errors.phone = 'Enter a 10 digit Indian mobile number, for example 98765 43210.'

  if (fields.whatsapp.trim() && !isValidIndianMobile(fields.whatsapp))
    errors.whatsapp = 'Enter a 10 digit number, or leave this empty.'

  if (!fields.interest) errors.interest = 'Tell us whether you are buying, renting, selling or looking at commercial.'
  if (!fields.locality) errors.locality = 'Pick the area you are interested in.'

  if (fields.requirements.length > 600) errors.requirements = 'Please keep this under 600 characters.'

  if (!fields.consent) errors.consent = 'Please tick the box so we know we may contact you.'

  return errors
}

export type LeadSubmission = {
  fields: LeadFields
  source: string
  pageUrl: string
  referrer: string
  propertySlug?: string
  propertyTitle?: string
  wantsSiteVisit?: boolean
  extra?: Record<string, string>
}

export type SubmitOutcome =
  | { status: 'ok' }
  | { status: 'duplicate' }
  | { status: 'not-configured' }
  | { status: 'error'; message: string }

/**
 * The endpoint is read at build time from VITE_LEADS_ENDPOINT.
 * It is a public URL (a form service or your own API), never a secret key:
 * anything in a Vite env var ends up in the browser bundle.
 */
const ENDPOINT = (import.meta.env.VITE_LEADS_ENDPOINT as string | undefined)?.trim() ?? ''

/** Supabase is the primary backend; a generic endpoint is kept as a fallback. */
export const leadsBackend: 'supabase' | 'endpoint' | 'none' = supabaseConfigured
  ? 'supabase'
  : ENDPOINT.length > 0
    ? 'endpoint'
    : 'none'

export const leadsEndpointConfigured = leadsBackend !== 'none'

const LAST_SUBMISSION_KEY = 'bp.lead.lastSubmission'
const SEEN_KEY = 'bp.lead.seenAt'
const SEEN_DAYS = 30
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000

type LastSubmission = { fingerprint: string; at: number }

function readLastSubmission(): LastSubmission | null {
  try {
    const raw = window.localStorage.getItem(LAST_SUBMISSION_KEY)
    return raw ? (JSON.parse(raw) as LastSubmission) : null
  } catch {
    return null
  }
}

function fingerprintOf(submission: LeadSubmission): string {
  return [
    normalizePhone(submission.fields.phone),
    submission.fields.interest,
    submission.fields.locality,
  ].join('|')
}

/** True when the same phone already sent the same enquiry in the last ten minutes. */
export function isDuplicate(submission: LeadSubmission): boolean {
  const last = readLastSubmission()
  if (!last) return false
  if (Date.now() - last.at > DUPLICATE_WINDOW_MS) return false
  return last.fingerprint === fingerprintOf(submission)
}

export function markSubmitted(submission: LeadSubmission): void {
  try {
    window.localStorage.setItem(
      LAST_SUBMISSION_KEY,
      JSON.stringify({ fingerprint: fingerprintOf(submission), at: Date.now() } satisfies LastSubmission),
    )
    window.localStorage.setItem(SEEN_KEY, String(Date.now()))
  } catch {
    /* storage can be blocked; the in-memory guard in the form still applies */
  }
}

export function hasRecentlySubmitted(): boolean {
  const last = readLastSubmission()
  return Boolean(last && Date.now() - last.at < DUPLICATE_WINDOW_MS)
}

export function hasSeenPrompt(): boolean {
  try {
    const raw = window.localStorage.getItem(SEEN_KEY)
    if (!raw) return false
    return Date.now() - Number(raw) < SEEN_DAYS * 24 * 60 * 60 * 1000
  } catch {
    return false
  }
}

export function markPromptSeen(): void {
  try {
    window.localStorage.setItem(SEEN_KEY, String(Date.now()))
  } catch {
    /* ignore */
  }
}

export async function submitLead(submission: LeadSubmission): Promise<SubmitOutcome> {
  if (isDuplicate(submission)) return { status: 'duplicate' }
  if (!leadsEndpointConfigured) return { status: 'not-configured' }

  if (leadsBackend === 'supabase') {
    const result = await insertLead({
      full_name: submission.fields.name.trim(),
      phone: normalizePhone(submission.fields.phone),
      email: null,
      interest_type: submission.fields.interest,
      preferred_location: submission.fields.locality,
      budget: submission.fields.budget || null,
      message: submission.fields.requirements.trim() || null,
      property_id: submission.propertySlug ?? null,
      property_title: submission.propertyTitle ?? null,
      wants_site_visit: Boolean(submission.wantsSiteVisit),
      lead_source: submission.source,
    })

    if (result.ok) {
      markSubmitted(submission)
      return { status: 'ok' }
    }
    if (result.code === 'duplicate') return { status: 'duplicate' }
    if (result.code === 'rate_limited') {
      return { status: 'error', message: 'Too many enquiries from this number in the last hour.' }
    }
    if (result.code === 'spam') {
      return { status: 'error', message: 'That message was rejected by the spam filter.' }
    }
    if (result.code === 'not_configured') return { status: 'not-configured' }
    return { status: 'error', message: result.message }
  }

  const payload = {
    name: submission.fields.name.trim(),
    phone: normalizePhone(submission.fields.phone),
    whatsapp: submission.fields.whatsapp ? normalizePhone(submission.fields.whatsapp) : '',
    interest: submission.fields.interest,
    locality: submission.fields.locality,
    budget: submission.fields.budget,
    requirements: submission.fields.requirements.trim(),
    consent: true,
    consentText:
      'Visitor agreed to be contacted by phone or WhatsApp about this property enquiry.',
    source: submission.source,
    propertySlug: submission.propertySlug ?? '',
    pageUrl: submission.pageUrl,
    referrer: submission.referrer,
    submittedAt: new Date().toISOString(),
    ...submission.extra,
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 12000)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      return { status: 'error', message: `The form service answered with ${response.status}.` }
    }

    markSubmitted(submission)
    return { status: 'ok' }
  } catch (error) {
    const message =
      error instanceof DOMException && error.name === 'AbortError'
        ? 'The request timed out.'
        : 'The request could not reach the server.'
    return { status: 'error', message }
  } finally {
    window.clearTimeout(timeout)
  }
}
<<<<<<< HEAD

/**
 * The enquiry as a WhatsApp message the owner can read and reply to.
 *
 * This is the primary delivery route: the visitor presses send inside WhatsApp,
 * so the lead arrives as a real message from a real number. Nothing is claimed
 * to have been sent until the visitor does that.
 */
export function buildLeadWhatsAppMessage(submission: LeadSubmission): string {
  const { fields } = submission
  const locality = localities.find((item) => item.slug === fields.locality)?.name
  const lines = ['New enquiry from the Balaji Properties website', '']

  lines.push(`Name: ${fields.name.trim()}`)
  lines.push(`Mobile: ${normalizePhone(fields.phone)}`)
  if (fields.whatsapp.trim()) lines.push(`WhatsApp: ${normalizePhone(fields.whatsapp)}`)
  if (fields.interest) lines.push(`Looking to: ${interestLabels[fields.interest]}`)
  lines.push(`Area: ${locality ?? 'Other area in Ghaziabad'}`)
  if (fields.budget) lines.push(`Budget: ${fields.budget}`)
  if (submission.extra?.propertyType) lines.push(`Property type: ${submission.extra.propertyType}`)
  if (fields.requirements.trim()) lines.push(`Details: ${fields.requirements.trim()}`)
  if (submission.propertyTitle) lines.push(`Property: ${submission.propertyTitle}`)
  if (submission.wantsSiteVisit) lines.push('Wants a site visit')
  lines.push('', `Sent from ${submission.pageUrl}`)

  return lines.join('\n')
}

/** A wa.me link carrying the enquiry, or null while the number is a placeholder. */
export function leadWhatsAppHref(submission: LeadSubmission): string | null {
  if (site.whatsapp.placeholder) return null
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(buildLeadWhatsAppMessage(submission))}`
}

/** Phone fallback shown whenever the WhatsApp handoff cannot happen. */
export const callFallback = { display: site.phone.display, href: site.phone.href }
=======
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
