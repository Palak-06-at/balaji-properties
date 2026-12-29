import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/layout/Logo'
import { site } from '@/lib/site'
import { useLeadModal } from '@/components/leads/LeadModalProvider'
import { cn } from '@/lib/cn'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Buy Property', to: '/properties?deal=buy' },
  { label: 'Rent Property', to: '/properties?deal=rent' },
  { label: 'Sell Property', to: '/sell' },
  { label: 'Explore Localities', to: '/localities' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

export function Navbar() {
  const { openLeadModal } = useLeadModal()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-300',
        scrolled ? 'border-line bg-ivory/95 backdrop-blur-sm' : 'border-transparent bg-ivory',
      )}
    >
      <div className="shell flex h-[76px] items-center justify-between gap-6">
        <Link to="/" aria-label="Balaji Properties, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="ml-auto hidden items-center gap-7 xl:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-graphite transition-colors duration-200 hover:text-sage-dark"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-sage-dark transition-transform duration-300 ease-smooth group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            type="button"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => openLeadModal({ source: 'navbar' })}
          >
            Enquire Now
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-sand xl:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu size={18} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ivory xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="shell flex h-[76px] items-center justify-between border-b border-line">
            <Link to="/" aria-label="Balaji Properties, home">
              <Logo />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center border border-line text-ink"
              aria-label="Close menu"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>
          <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto py-6">
            <ul className="divide-y divide-line">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-4 font-display text-2xl text-ink"
                  >
                    {link.label}
                    <span className="text-sage" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-4">
              <Button
                type="button"
                size="md"
                className="w-full"
                onClick={() => {
                  setOpen(false)
                  openLeadModal({ source: 'mobile-menu' })
                }}
              >
                Enquire Now
              </Button>
              <p className="flex items-center gap-2 text-xs text-muted">
                <Phone size={13} strokeWidth={1.6} aria-hidden="true" />
                {site.phone.placeholder ? `${site.phone.display} (placeholder)` : site.phone.display}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
