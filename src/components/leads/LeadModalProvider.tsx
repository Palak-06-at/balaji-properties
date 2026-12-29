import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { LeadForm } from '@/components/leads/LeadForm'
import { hasRecentlySubmitted, hasSeenPrompt, markPromptSeen, type Interest } from '@/lib/leads'

type OpenOptions = {
  source: string
  interest?: Interest
  locality?: string
  propertySlug?: string
  propertyTitle?: string
  siteVisit?: boolean
}

type LeadModalContextValue = {
  openLeadModal: (options?: OpenOptions) => void
}

const LeadModalContext = createContext<LeadModalContextValue | null>(null)

export function useLeadModal(): LeadModalContextValue {
  const context = useContext(LeadModalContext)
  if (!context) throw new Error('useLeadModal must be used inside LeadModalProvider')
  return context
}

const AUTO_OPEN_DELAY_MS = 6500

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [options, setOptions] = useState<OpenOptions | null>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const autoOpenedRef = useRef(false)
  const location = useLocation()

  const openLeadModal = useCallback((next?: OpenOptions) => {
    autoOpenedRef.current = true
    setOptions(next ?? { source: 'manual' })
  }, [])

  const close = useCallback(() => {
    setOptions(null)
    markPromptSeen()
  }, [])

  // Timed invitation on a first visit, plus desktop exit intent.
  useEffect(() => {
    if (hasSeenPrompt() || hasRecentlySubmitted()) return
    const isLegalPage = ['/privacy', '/terms'].includes(location.pathname)
    if (isLegalPage) return

    const timer = window.setTimeout(() => {
      if (!autoOpenedRef.current) {
        autoOpenedRef.current = true
        setOptions({ source: 'auto-timer' })
      }
    }, AUTO_OPEN_DELAY_MS)

    const onExitIntent = (event: MouseEvent) => {
      if (event.clientY > 8 || autoOpenedRef.current) return
      autoOpenedRef.current = true
      setOptions({ source: 'exit-intent' })
    }

    document.addEventListener('mouseleave', onExitIntent)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('mouseleave', onExitIntent)
    }
    // Intentionally runs once per page load, not on every route change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!options) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key !== 'Tab') return
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusables || focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.querySelector<HTMLInputElement>('input:not([type="radio"]):not([type="checkbox"])')?.focus()
    }, 120)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [options, close])

  return (
    <LeadModalContext.Provider value={{ openLeadModal }}>
      {children}
      {options && (
        <div className="fixed inset-0 z-[60]" role="presentation">
          <div
            className="absolute inset-0 animate-fadeIn bg-ink/45 backdrop-blur-[2px]"
            onClick={close}
            aria-hidden="true"
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            className="absolute inset-x-0 bottom-0 max-h-[92vh] animate-slideUp overflow-y-auto border-t border-line bg-ivory shadow-soft lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[500px] lg:animate-slideIn lg:border-l lg:border-t-0"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-ivory/95 px-6 py-4 backdrop-blur-sm sm:px-8">
              <p className="eyebrow text-[10px]">Free consultation</p>
              <button
                type="button"
                onClick={close}
                className="flex h-9 w-9 items-center justify-center border border-line text-ink transition-colors hover:border-sand"
                aria-label="Close enquiry form"
              >
                <X size={17} strokeWidth={1.6} />
              </button>
            </div>

            <div className="px-6 py-7 sm:px-8">
              <h2 id="lead-modal-title" className="text-[1.9rem] leading-[1.15] text-ink">
                Looking for Your Perfect Property?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Tell us what you are looking for, and our property experts will help you find the right match.
              </p>

              <div className="mt-7">
                <LeadForm
                  source={options.source}
                  propertySlug={options.propertySlug}
                  propertyTitle={options.propertyTitle}
                  initialInterest={options.interest}
                  initialLocality={options.locality}
                  siteVisit={options.siteVisit}
                  compact
                  onDone={close}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </LeadModalContext.Provider>
  )
}
