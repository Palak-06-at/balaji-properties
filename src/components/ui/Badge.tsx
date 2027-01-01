import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeProps = {
  children: ReactNode
  tone?: 'sample' | 'neutral' | 'sage'
  className?: string
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em]',
        tone === 'sample' && 'bg-sage-deep text-ivory',
        tone === 'neutral' && 'bg-ivory text-graphite ring-1 ring-line',
        tone === 'sage' && 'bg-sage-light text-sage-deep',
        className,
      )}
    >
      {children}
    </span>
  )
}
