
type BadgeVariant = 'info' | 'warning' | 'neutral' | 'muted' | 'success' | 'error'

interface BadgeProps {
  variant: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  // EXACT COLORS from tailwind.config.js status tokens with 1px border
  info:    'badge-info text-xs font-medium border',
  warning: 'badge-warning text-xs font-medium border',
  neutral: 'badge-neutral text-xs font-medium border',
  muted:   'badge-muted text-xs font-medium border',
  success: 'badge-success bg-success-100 text-success-700 border border-success-700',
  error:   'badge-error bg-error-100 text-error-700 border border-error-700',
}

// Inline styles for exact status colors from tailwind.config.js
const variantStyles: Record<BadgeVariant, React.CSSProperties> = {
  info: {
    backgroundColor: '#E8EEFB',
    color: '#1B4FD8',
    borderColor: '#1B4FD8',
  },
  warning: {
    backgroundColor: '#FEF3C7',
    color: '#D97706',
    borderColor: '#D97706',
  },
  neutral: {
    backgroundColor: '#E8E8F0',
    color: '#3D3D5C',
    borderColor: '#8A8AAD',
  },
  muted: {
    backgroundColor: '#F4F4F8',
    color: '#8A8AAD',
    borderColor: '#E8E8F0',
  },
  success: {},
  error: {},
}

export function Badge({ variant, children, className = '' }: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center px-2 py-0.5 rounded-full',
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={variantStyles[variant]}
    >
      {children}
    </span>
  )
}
