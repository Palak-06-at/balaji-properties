import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type ContainerProps = {
  as?: ElementType
  className?: string
  children: ReactNode
  id?: string
}

export function Container({ as: Tag = 'div', className, children, id }: ContainerProps) {
  return (
    <Tag id={id} className={cn('shell', className)}>
      {children}
    </Tag>
  )
}
