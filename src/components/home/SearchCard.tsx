import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, Select } from '@/components/ui/Field'
import { localities } from '@/lib/localities'
import { budgetBands, propertyTypes, type Deal } from '@/lib/properties'
import { cn } from '@/lib/cn'

type SearchCardProps = {
  initialDeal?: Deal
  initialLocality?: string
  initialType?: string
  initialBudget?: string
  className?: string
}

export function SearchCard({
  initialDeal = 'buy',
  initialLocality = '',
  initialType = '',
  initialBudget = '',
  className,
}: SearchCardProps) {
  const [deal, setDeal] = useState<Deal>(initialDeal)
  const [locality, setLocality] = useState(initialLocality)
  const [type, setType] = useState(initialType)
  const [budget, setBudget] = useState(initialBudget)
  const navigate = useNavigate()

  const changeDeal = (next: Deal) => {
    setDeal(next)
    setBudget('')
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const params = new URLSearchParams()
    params.set('deal', deal)
    if (locality) params.set('locality', locality)
    if (type) params.set('type', type)
    if (budget) params.set('budget', budget)
    navigate(`/properties?${params.toString()}`)
  }

  return (
    <form
      onSubmit={submit}
      className={cn('border border-line bg-white p-5 shadow-card sm:p-6', className)}
      aria-label="Property search"
    >
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="inline-flex border border-line" role="group" aria-label="Buy or rent">
          {(['buy', 'rent'] as Deal[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => changeDeal(option)}
              aria-pressed={deal === option}
              className={cn(
                'px-5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                deal === option ? 'bg-sage-deep text-ivory' : 'bg-white text-graphite hover:bg-cream',
              )}
            >
              {option === 'buy' ? 'Buy' : 'Rent'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_auto] lg:items-end">
        <Field label="Locality" htmlFor="search-locality">
          <Select id="search-locality" value={locality} onChange={(e) => setLocality(e.target.value)}>
            <option value="">Any locality</option>
            {localities.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Property type" htmlFor="search-type">
          <Select id="search-type" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any type</option>
            {propertyTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Budget" htmlFor="search-budget">
          <Select id="search-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">Any budget</option>
            {budgetBands[deal].map((band) => (
              <option key={band.key} value={band.key}>
                {band.label}
              </option>
            ))}
          </Select>
        </Field>

        <Button type="submit" size="md" className="h-[46px] w-full lg:w-auto">
          <Search size={14} strokeWidth={1.8} aria-hidden="true" />
          Search
        </Button>
      </div>
    </form>
  )
}
