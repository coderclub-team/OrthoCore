import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Props = { className?: string; light?: boolean; showTagline?: boolean }

export function Logo({ className, light, showTagline }: Props) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-3 group', className)} aria-label="Ammayappar Surgicare home">
      <img
        src={`${import.meta.env.BASE_URL}icons/playstore.png`}
        alt="Ammayappar Surgicare logo"
        className="h-10 w-10 rounded-md object-cover"
      />
      <span className="flex flex-col leading-none">
        <span className={cn('font-heading text-xl font-extrabold tracking-tight', light ? 'text-white' : 'text-navy')}>
<<<<<<< HEAD
          Ammayappar<span className={light ? 'text-[#7DD3CE]' : 'text-teal'}>Surgicare</span>
=======
          Ammayappar<span className={light ? 'text-teal-light' : 'text-teal'}>Surgicare</span>
>>>>>>> 0f82cc1 (logo abd brand details updated)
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
