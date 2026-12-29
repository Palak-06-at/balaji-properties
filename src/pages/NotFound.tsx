import { ButtonLink } from '@/components/ui/Button'

export function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl">This page is not here</h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be old, or the page may have moved. The properties and localities are still where you left
        them.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink to="/">Back to home</ButtonLink>
        <ButtonLink to="/properties" variant="outline">
          View properties
        </ButtonLink>
      </div>
    </div>
  )
}
