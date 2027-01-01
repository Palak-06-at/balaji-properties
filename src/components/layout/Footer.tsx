import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
<<<<<<< HEAD
import { addressLines, site } from '@/lib/site'
=======
import { site } from '@/lib/site'
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
import { localities } from '@/lib/localities'

const quickLinks = [
  { label: 'Buy Property', to: '/properties?deal=buy' },
  { label: 'Rent Property', to: '/properties?deal=rent' },
  { label: 'Sell Property', to: '/sell' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="shell grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            A property consultancy working across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali in
            Ghaziabad.
          </p>
          <p className="mt-5 text-xs leading-relaxed text-muted">
            Social profiles have not been set up yet, so there are no social links here.
          </p>
        </div>

        <div>
          <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-graphite">Quick links</h3>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-sm text-muted transition-colors hover:text-sage-dark">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-graphite">Localities</h3>
          <ul className="mt-5 space-y-3">
            {localities.map((locality) => (
              <li key={locality.slug}>
                <Link
                  to={`/localities/${locality.slug}`}
                  className="text-sm text-muted transition-colors hover:text-sage-dark"
                >
                  {locality.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-graphite">Contact</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li>
              {site.phone.placeholder ? (
                <span>{site.phone.display} <span className="text-[11px] text-muted/80">(placeholder)</span></span>
              ) : (
                <a href={site.phone.href} className="transition-colors hover:text-sage-dark">
                  {site.phone.display}
                </a>
              )}
            </li>
            <li>
<<<<<<< HEAD
              {site.email.placeholder ? (
                <span>
                  {site.email.display} <span className="text-[11px] text-muted/80">(placeholder)</span>
                </span>
              ) : (
                <a href={`mailto:${site.email.display}`} className="transition-colors hover:text-sage-dark">
                  {site.email.display}
                </a>
              )}
            </li>
            <li>{site.hours.display}</li>
            <li className="leading-relaxed">
              {addressLines.map((line) => (
=======
              {site.email.display} <span className="text-[11px] text-muted/80">(placeholder)</span>
            </li>
            <li>{site.hours.display}</li>
            <li className="leading-relaxed">
              {site.address.lines.map((line) => (
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Balaji Properties. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-sage-dark">
              Privacy policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-sage-dark">
              Terms and conditions
            </Link>
          </div>
        </div>
        <div className="shell pb-6">
          <p className="text-[11px] leading-relaxed text-muted/80">
<<<<<<< HEAD
            The email address, the exact office address and the business hours are shown as placeholders until the
            business confirms them. Property cards marked “Sample” are layout examples, not live inventory.
=======
            Phone, WhatsApp, email, address and business hours are shown as placeholders until the business
            confirms them. Property cards marked “Sample” are layout examples, not live inventory.
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
          </p>
        </div>
      </div>
    </footer>
  )
}
