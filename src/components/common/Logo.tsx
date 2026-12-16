import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Props = { className?: string; light?: boolean; showTagline?: boolean }

export function Logo({ className, light, showTagline }: Props) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-3 group', className)} aria-label="OrthoCore home">
      <span
        className={cn(
          'relative flex h-10 w-10 items-center justify-center rounded-md border transition-colors',
          light ? 'border-white/20 bg-white/10 text-white' : 'border-navy/10 bg-navy text-white',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 3v18M7 6l5-3 5 3M7 18l5 3 5-3M6 9h12M6 15h12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-xl font-extrabold tracking-tight', light ? 'text-white' : 'text-navy')}>
          Ortho<span className={light ? 'text-[#7DD3CE]' : 'text-teal'}>Core</span>
        </span>
        {showTagline && (
          <span className={cn('mt-1 text-[10px] font-semibold uppercase tracking-[0.2em]', light ? 'text-slate-300' : 'text-muted')}>
            Orthopedic Solutions
          </span>
        )}
      </span>
    </Link>
  )
}
