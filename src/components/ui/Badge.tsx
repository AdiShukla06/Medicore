import type { ReactNode } from 'react'

type BadgeVariant = 'dark' | 'teal' | 'red' | 'muted' | 'lavender' | 'active' | 'critical' | 'inactive'

interface BadgeProps {
  variant?: BadgeVariant
  children: ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  dark: 'bg-brand-dark text-white',
  teal: 'bg-primary-container/15 text-primary-container',
  red: 'bg-error/10 text-error',
  muted: 'bg-surface-variant text-on-surface-variant',
  lavender: 'bg-secondary/10 text-secondary',
  active: 'bg-[#E5ECE9] text-primary',
  critical: 'bg-error-container text-error',
  inactive: 'bg-surface-variant text-on-surface-variant',
}

export function Badge({ variant = 'muted', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 rounded-full font-pill-callout text-pill-callout ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
