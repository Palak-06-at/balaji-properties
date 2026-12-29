import { useEffect, useMemo, useState } from 'react'
import { Loader2, LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Input, Select } from '@/components/ui/Field'
import { fetchLeads, signIn, supabaseConfigured, updateLead, type LeadRow, type LeadStatus } from '@/lib/supabase'
import { localities } from '@/lib/localities'
import { interestLabels, type Interest } from '@/lib/leads'

const STATUSES: LeadStatus[] = ['new', 'contacted', 'visit_scheduled', 'negotiating', 'closed_won', 'closed_lost']
const TOKEN_KEY = 'bp.admin.token'

export function AdminPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY))
  const [rows, setRows] = useState<LeadRow[]>([])
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [localityFilter, setLocalityFilter] = useState('')
  const [interestFilter, setInterestFilter] = useState('')
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({})

  const load = async (activeToken: string) => {
    setStatus('loading')
    const result = await fetchLeads(activeToken)
    if (result.ok) {
      setRows(result.rows)
      setStatus('idle')
      setMessage(result.rows.length === 0 ? 'Signed in. No leads yet, or this account is not in the admins table.' : '')
    } else {
      setStatus('error')
      setMessage(result.message)
    }
  }

  useEffect(() => {
    if (token) void load(token)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const handleSignIn = async (event: React.FormEvent) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    const result = await signIn(email, password)
    if (!result.ok) {
      setStatus('error')
      setMessage(result.message)
      return
    }
    sessionStorage.setItem(TOKEN_KEY, result.token)
    setToken(result.token)
  }

  const filtered = useMemo(
    () =>
      rows.filter(
        (row) =>
          (!localityFilter || row.preferred_location === localityFilter) &&
          (!interestFilter || row.interest_type === interestFilter),
      ),
    [rows, localityFilter, interestFilter],
  )

  const save = async (row: LeadRow, patch: { lead_status?: LeadStatus; follow_up_notes?: string }) => {
    if (!token) return
    const result = await updateLead(token, row.id, patch)
    if (result.ok) {
      setRows((previous) => previous.map((item) => (item.id === row.id ? { ...item, ...patch } : item)))
    } else {
      setMessage(result.message ?? 'Update failed.')
    }
  }

  if (!supabaseConfigured) {
    return (
      <div className="shell max-w-2xl py-20">
        <span className="flex h-12 w-12 items-center justify-center border border-line bg-white">
          <LockKeyhole size={18} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl">Lead dashboard is not connected</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, run supabase/schema.sql in the Supabase project, add your
          user to the admins table, then rebuild. See docs/supabase-setup.md.
        </p>
      </div>
    )
  }

  if (!token) {
    return (
      <div className="shell max-w-md py-20">
        <span className="flex h-12 w-12 items-center justify-center border border-line bg-white">
          <LockKeyhole size={18} strokeWidth={1.6} className="text-sage-dark" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl">Sign in</h1>
        <p className="mt-2 text-sm text-muted">Staff only. Leads are readable only by accounts in the admins table.</p>
        <form onSubmit={handleSignIn} className="mt-8 space-y-4">
          <Field label="Email" htmlFor="admin-email" required>
            <Input id="admin-email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} />
          </Field>
          <Field label="Password" htmlFor="admin-password" required>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <Button type="submit" className="w-full" disabled={status === 'loading'}>
            {status === 'loading' ? <Loader2 size={15} className="animate-spin" aria-hidden="true" /> : 'Sign in'}
          </Button>
          {message && <p className="text-xs text-red-800">{message}</p>}
        </form>
      </div>
    )
  }

  return (
    <div className="shell py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl">Leads</h1>
          <p className="mt-2 text-sm text-muted">
            {filtered.length} of {rows.length} enquiries
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            sessionStorage.removeItem(TOKEN_KEY)
            setToken(null)
            setRows([])
          }}
        >
          Sign out
        </Button>
      </div>

      <div className="mt-6 grid gap-4 border border-line bg-white p-5 sm:grid-cols-3">
        <Field label="Locality" htmlFor="admin-locality">
          <Select id="admin-locality" value={localityFilter} onChange={(e) => setLocalityFilter(e.target.value)}>
            <option value="">All localities</option>
            {localities.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
            <option value="other">Other</option>
          </Select>
        </Field>
        <Field label="Interest" htmlFor="admin-interest">
          <Select id="admin-interest" value={interestFilter} onChange={(e) => setInterestFilter(e.target.value)}>
            <option value="">All interests</option>
            {(Object.keys(interestLabels) as Interest[]).map((key) => (
              <option key={key} value={key}>
                {interestLabels[key]}
              </option>
            ))}
          </Select>
        </Field>
        <div className="flex items-end">
          <Button type="button" variant="quiet" className="w-full" onClick={() => token && load(token)}>
            Refresh
          </Button>
        </div>
      </div>

      {message && <p className="mt-4 text-xs text-muted">{message}</p>}

      <div className="mt-6 space-y-4">
        {filtered.map((row) => (
          <article key={row.id} className="border border-line bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-lg text-ink">
                  {row.full_name} <span className="text-sm text-muted">· {row.phone}</span>
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                  {interestLabels[row.interest_type]} · {row.preferred_location} · {row.budget || 'budget not given'}
                  {row.wants_site_visit ? ' · site visit requested' : ''}
                </p>
                {row.property_title && <p className="mt-2 text-sm text-graphite">Property: {row.property_title}</p>}
                {row.message && <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{row.message}</p>}
                <p className="mt-2 text-[11px] text-muted">
                  {new Date(row.created_at).toLocaleString('en-IN')} · source: {row.lead_source}
                </p>
              </div>
              <div className="w-full max-w-[220px] space-y-2">
                <Select
                  aria-label={`Status for ${row.full_name}`}
                  value={row.lead_status}
                  onChange={(e) => save(row, { lead_status: e.target.value as LeadStatus })}
                >
                  {STATUSES.map((value) => (
                    <option key={value} value={value}>
                      {value.replace('_', ' ')}
                    </option>
                  ))}
                </Select>
                <Input
                  aria-label={`Follow up notes for ${row.full_name}`}
                  placeholder="Follow-up note"
                  value={notesDraft[row.id] ?? row.follow_up_notes ?? ''}
                  onChange={(e) => setNotesDraft((previous) => ({ ...previous, [row.id]: e.target.value }))}
                  onBlur={(e) => save(row, { follow_up_notes: e.target.value })}
                />
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && status !== 'loading' && (
          <p className="border border-dashed border-sand bg-white/60 p-8 text-sm text-muted">No leads match this filter.</p>
        )}
      </div>
    </div>
  )
}
