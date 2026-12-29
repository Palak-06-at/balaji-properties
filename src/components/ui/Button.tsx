import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'outline' | 'quiet' | 'onDark'
export type ButtonSize = 'sm' | 'md' | 'lg'

export function buttonClasses(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 font-sans font-medium uppercase tracking-[0.16em] transition-colors duration-300 ease-smooth disabled:cursor-not-allowed disabled:opacity-60',
    size === 'sm' && 'px-4 py-2.5 text-[10px]',
    size === 'md' && 'px-6 py-3.5 text-[11px]',
    size === 'lg' && 'px-7 py-4 text-xs',
    variant === 'primary' && 'bg-sage-deep text-ivory hover:bg-ink',
    variant === 'outline' && 'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-ivory',
    variant === 'quiet' && 'border border-line bg-white text-ink hover:border-sand hover:bg-cream',
    variant === 'onDark' && 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink',
    className,
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  return (
    <button className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

type ButtonLinkProps = LinkProps & {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
  className?: string
}

export function ButtonLink({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </Link>
  )
}

type ButtonAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  children: ReactNode
}

export function ButtonAnchor({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonAnchorProps) {
  return (
    <a className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </a>
  )
}
