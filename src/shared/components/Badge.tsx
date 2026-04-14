import { cn } from '@/shared/utils/cn'

type BadgeVariant = 'bug' | 'feature' | 'improvement' | 'task'
  | 'todo' | 'in-progress' | 'done' | 'cancelled'

const variantStyles: Record<BadgeVariant, string> = {
  bug:           'bg-red-100 text-red-700',
  feature:       'bg-purple-100 text-purple-700',
  improvement:   'bg-blue-100 text-blue-700',
  task:          'bg-gray-100 text-gray-700',
  'todo':        'bg-gray-100 text-gray-600',
  'in-progress': 'bg-yellow-100 text-yellow-700',
  'done':        'bg-green-100 text-green-700',
  'cancelled':   'bg-gray-100 text-gray-400 line-through',
}

interface BadgeProps {
  variant: BadgeVariant
  label?: string
}

export function Badge({ variant, label }: BadgeProps) {
  const text = label ?? variant
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        variantStyles[variant]
      )}
    >
      {text}
    </span>
  )
}
