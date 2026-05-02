import type { ReactNode, ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  loading?: boolean
  icon?: string
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary-container text-white hover:bg-primary shadow-sm',
  secondary: 'bg-white/80 border border-outline-variant/30 text-on-surface hover:bg-white shadow-sm',
  ghost: 'text-on-surface-variant hover:bg-surface-variant/50 hover:text-on-surface',
  outline: 'border border-primary text-primary hover:bg-primary/5',
}

export function Button({ variant = 'primary', loading = false, icon, children, className = '', disabled, ...props }: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-pill-callout text-pill-callout transition-all disabled:opacity-60 disabled:cursor-not-allowed ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      ) : null}
      {children}
    </button>
  )
}
