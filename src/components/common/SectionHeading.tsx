import { cn } from '@/lib/utils'

type Props = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', light, className }: Props) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cn('mb-3 text-sm font-semibold uppercase tracking-[0.18em]', light ? 'text-[#7DD3CE]' : 'text-teal')}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn('text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem]', light ? 'text-white' : 'text-navy')}>
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-base leading-7 sm:text-lg', light ? 'text-slate-300' : 'text-muted')}>{description}</p>
      )}
    </div>
  )
}
