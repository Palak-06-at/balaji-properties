import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Select } from '@/components/ui/Field'
import { PropertyCard } from '@/components/property/PropertyCard'
import { localities } from '@/lib/localities'
import {
  budgetBands,
  filterProperties,
  propertyTypes,
  type Deal,
  type PropertyType,
} from '@/lib/properties'
import { cn } from '@/lib/cn'

export function PropertiesPage() {
  const [params, setParams] = useSearchParams()

  const deal = (params.get('deal') as Deal | null) ?? ''
  const locality = params.get('locality') ?? ''
  const type = (params.get('type') as PropertyType | null) ?? ''
  const budget = params.get('budget') ?? ''
  const bhk = params.get('bhk') ?? ''
  const sort = params.get('sort') ?? 'featured'

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key === 'deal') next.delete('budget')
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const filtered = filterProperties({
      deal: deal || undefined,
      locality: locality || undefined,
      type: type || undefined,
      budget: budget || undefined,
      bhk: bhk || undefined,
    })
    if (sort === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    if (sort === 'area-desc') return [...filtered].sort((a, b) => b.areaSqft - a.areaSqft)
    return filtered
  }, [deal, locality, type, budget, bhk, sort])

  const budgetOptions = deal ? budgetBands[deal] : [...budgetBands.buy, ...budgetBands.rent]

  return (
    <div className="bg-ivory">
      <div className="border-b border-line bg-cream">
        <div className="shell py-12 lg:py-16">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-sand" aria-hidden="true" />
            Properties
          </p>
          <h1 className="mt-4 text-[2.2rem] leading-tight sm:text-4xl lg:text-[3rem]">
            Property across Vasundhara, Indirapuram, Raj Nagar Extension and Vaishali
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            Everything on this page is a sample listing, kept here so the layout and the filters can be reviewed
            before the office&rsquo;s real inventory is added.
          </p>
        </div>
      </div>

      <div className="shell py-10 lg:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex border border-line" role="group" aria-label="Buy or rent">
            {(['', 'buy', 'rent'] as const).map((option) => (
              <button
                key={option || 'all'}
                type="button"
                onClick={() => update('deal', option)}
                aria-pressed={deal === option}
                className={cn(
                  'px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors',
                  deal === option ? 'bg-sage-deep text-ivory' : 'bg-white text-graphite hover:bg-cream',
                )}
              >
                {option === '' ? 'All' : option === 'buy' ? 'Buy' : 'Rent'}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <p className="flex items-center gap-2 text-xs text-muted">
              <SlidersHorizontal size={14} strokeWidth={1.6} aria-hidden="true" />
              {results.length} {results.length === 1 ? 'sample listing' : 'sample listings'}
            </p>
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-muted">
              Sort
              <select
                value={sort}
                onChange={(e) => update('sort', e.target.value === 'featured' ? '' : e.target.value)}
                className="border border-line bg-white px-2 py-1.5 text-[11px] normal-case tracking-normal text-graphite"
              >
                <option value="featured">Default</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="area-desc">Largest first</option>
              </select>
            </label>
          </div>
        </div>

        <div className="mt-6 grid gap-4 border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Locality" htmlFor="filter-locality">
            <Select id="filter-locality" value={locality} onChange={(e) => update('locality', e.target.value)}>
              <option value="">Any locality</option>
              {localities.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Property type" htmlFor="filter-type">
            <Select id="filter-type" value={type} onChange={(e) => update('type', e.target.value)}>
              <option value="">Any type</option>
              {propertyTypes.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Budget" htmlFor="filter-budget">
            <Select id="filter-budget" value={budget} onChange={(e) => update('budget', e.target.value)}>
              <option value="">Any budget</option>
              {budgetOptions.map((band) => (
                <option key={band.key} value={band.key}>
                  {band.label}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Configuration" htmlFor="filter-bhk">
            <Select id="filter-bhk" value={bhk} onChange={(e) => update('bhk', e.target.value)}>
              <option value="">Any</option>
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={String(n)}>
                  {n} BHK
                </option>
              ))}
            </Select>
          </Field>
        </div>

        {results.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-dashed border-sand bg-white/60 px-6 py-16 text-center">
            <h2 className="font-display text-2xl text-ink">No sample listing matches that combination</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
              The sample set is small. Clear the filters to see all of them, or tell us what you are looking for and
              we will check the office&rsquo;s live inventory.
            </p>
            <Button type="button" variant="outline" className="mt-6" onClick={() => setParams(new URLSearchParams())}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
