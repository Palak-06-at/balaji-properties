/**
 * Minimal Supabase REST client.
 *
 * Only the anon key is ever used in the browser, and it is safe to expose: it is
 * what Row Level Security policies are written against. The service role key is
 * never referenced here and must never be shipped to a browser.
 */
const URL_BASE = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/$/, '') ?? ''
const ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? ''

export const supabaseConfigured = URL_BASE.length > 0 && ANON_KEY.length > 0

export type LeadStatus = 'new' | 'contacted' | 'visit_scheduled' | 'negotiating' | 'closed_won' | 'closed_lost'

export type LeadRow = {
  id: string
  full_name: string
  phone: string
  email: string | null
  interest_type: 'buy' | 'rent' | 'sell' | 'commercial'
  preferred_location: string
  budget: string | null
  message: string | null
  property_id: string | null
  property_title: string | null
  wants_site_visit: boolean
  lead_source: string
  lead_status: LeadStatus
  follow_up_notes: string | null
  created_at: string
}

function headers(accessToken?: string): HeadersInit {
  return {
    apikey: ANON_KEY,
    Authorization: `Bearer ${accessToken ?? ANON_KEY}`,
    'Content-Type': 'application/json',
  }
}

export async function insertLead(row: Record<string, unknown>): Promise<{ ok: true } | { ok: false; code: string; message: string }> {
  if (!supabaseConfigured) return { ok: false, code: 'not_configured', message: 'Supabase is not configured.' }
  try {
    const response = await fetch(`${URL_BASE}/rest/v1/leads`, {
      method: 'POST',
      headers: { ...headers(), Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    })
    if (response.ok) return { ok: true }
    const detail = await response.text()
    if (detail.includes('duplicate_lead')) return { ok: false, code: 'duplicate', message: 'duplicate_lead' }
    if (detail.includes('spam_rejected')) return { ok: false, code: 'spam', message: 'spam_rejected' }
    if (detail.includes('rate_limited')) return { ok: false, code: 'rate_limited', message: 'rate_limited' }
    return { ok: false, code: 'error', message: `${response.status}: ${detail.slice(0, 200)}` }
  } catch {
    return { ok: false, code: 'error', message: 'Network error' }
  }
}

export async function signIn(email: string, password: string): Promise<{ ok: true; token: string } | { ok: false; message: string }> {
  if (!supabaseConfigured) return { ok: false, message: 'Supabase is not configured.' }
  try {
    const response = await fetch(`${URL_BASE}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) {
      const detail = await response.text()
      return { ok: false, message: detail.includes('Invalid login') ? 'Wrong email or password.' : `Sign in failed (${response.status}).` }
    }
    const data = (await response.json()) as { access_token?: string }
    if (!data.access_token) return { ok: false, message: 'No token returned.' }
    return { ok: true, token: data.access_token }
  } catch {
    return { ok: false, message: 'Network error.' }
  }
}

export async function fetchLeads(token: string): Promise<{ ok: true; rows: LeadRow[] } | { ok: false; message: string }> {
  try {
    const response = await fetch(`${URL_BASE}/rest/v1/leads?select=*&order=created_at.desc&limit=200`, {
      headers: headers(token),
    })
    if (!response.ok) {
      const detail = await response.text()
      return { ok: false, message: `Could not read leads (${response.status}). ${detail.slice(0, 160)}` }
    }
    return { ok: true, rows: (await response.json()) as LeadRow[] }
  } catch {
    return { ok: false, message: 'Network error.' }
  }
}

export async function updateLead(
  token: string,
  id: string,
  patch: { lead_status?: LeadStatus; follow_up_notes?: string },
): Promise<{ ok: boolean; message?: string }> {
  try {
    const response = await fetch(`${URL_BASE}/rest/v1/leads?id=eq.${id}`, {
      method: 'PATCH',
      headers: { ...headers(token), Prefer: 'return=minimal' },
      body: JSON.stringify(patch),
    })
    if (response.ok) return { ok: true }
    return { ok: false, message: `Update failed (${response.status}).` }
  } catch {
    return { ok: false, message: 'Network error.' }
  }
}
