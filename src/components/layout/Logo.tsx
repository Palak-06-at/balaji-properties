import { cn } from '@/lib/cn'

type LogoProps = {
  className?: string
  tone?: 'dark' | 'light'
}

/** Monogram + wordmark. Pure type and a hairline house mark, no image request. */
export function Logo({ className, tone = 'dark' }: LogoProps) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <span
        className={cn(
          'flex h-10 w-10 items-center justify-center border',
          tone === 'dark' ? 'border-sand bg-white' : 'border-ivory/30 bg-transparent',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M4 12.6 12 5.5l8 7.1"
            stroke={tone === 'dark' ? '#3F4B3B' : '#FAF7F1'}
            strokeWidth="1.4"
            strokeLinecap="square"
          />
          <path
            d="M6.4 11.6V19h11.2v-7.4"
            stroke={tone === 'dark' ? '#3F4B3B' : '#FAF7F1'}
            strokeWidth="1.4"
            strokeLinecap="square"
          />
          <path d="M10.2 19v-4.2h3.6V19" stroke="#7C8F76" strokeWidth="1.3" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
<<<<<<< HEAD
            'font-display text-[1.35rem] font-semibold tracking-[0.08em]',
            tone === 'dark' ? 'text-brick' : 'text-ivory',
=======
            'font-display text-[1.35rem] tracking-[0.08em]',
            tone === 'dark' ? 'text-ink' : 'text-ivory',
>>>>>>> b3197578ca2ec384a5a5688467a88b2f0661fc8d
          )}
        >
          BALAJI
        </span>
        <span
          className={cn(
            'mt-1 text-[9px] font-medium uppercase tracking-[0.34em]',
            tone === 'dark' ? 'text-muted' : 'text-ivory/70',
          )}
        >
          Properties
        </span>
      </span>
    </span>
  )
}
