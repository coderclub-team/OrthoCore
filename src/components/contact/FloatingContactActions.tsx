import { MessageCircle, Phone, MapPin } from 'lucide-react'
import { getWhatsAppLink, getPhoneLink, getDirectionsLink } from '@/config/contact'
import { cn } from '@/lib/utils'

type Action = {
  label: string
  href: string
  icon: typeof Phone
  className: string
  external?: boolean
}

const actions: Action[] = [
  {
    label: 'Chat on WhatsApp',
    href: getWhatsAppLink(),
    icon: MessageCircle,
    className: 'bg-[#25D366] hover:bg-[#1fb85a] text-white',
    external: true,
  },
  {
    label: 'Call us',
    href: getPhoneLink(),
    icon: Phone,
    className: 'bg-navy hover:bg-navy-dark text-white',
  },
  {
    label: 'Get directions to our office',
    href: getDirectionsLink(),
    icon: MapPin,
    className: 'bg-teal hover:bg-teal-dark text-white',
    external: true,
  },
]

export function FloatingContactActions() {
  return (
    <div
      className="fixed right-4 bottom-4 z-40 flex flex-col gap-3 sm:right-6 sm:bottom-6"
      aria-label="Quick contact actions"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {actions.map((action) => {
        const Icon = action.icon
        return (
          <a
            key={action.label}
            href={action.href}
            target={action.external ? '_blank' : undefined}
            rel={action.external ? 'noopener noreferrer' : undefined}
            aria-label={action.label}
            title={action.label}
            className={cn(
              'group relative flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 sm:h-14 sm:w-14',
              action.className,
            )}
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-navy px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 lg:block">
              {action.label}
            </span>
          </a>
        )
      })}
    </div>
  )
}
