import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'white'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none'
const variants: Record<Variant, string> = {
  primary: 'bg-teal text-white hover:bg-teal-dark shadow-sm hover:shadow-md',
  secondary: 'bg-navy text-white hover:bg-navy-dark shadow-sm hover:shadow-md',
  outline: 'border border-navy/20 text-navy bg-transparent hover:bg-navy hover:text-white',
  ghost: 'text-navy hover:bg-slate-bg',
  white: 'bg-white text-navy hover:bg-teal-light shadow-sm',
}
const sizes: Record<Size, string> = {
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }

type ButtonProps = Common & ButtonHTMLAttributes<HTMLButtonElement> & { to?: undefined; href?: undefined }
type LinkProps = Common & { to: string; href?: undefined } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
type AnchorProps = Common & { href: string; to?: undefined } & AnchorHTMLAttributes<HTMLAnchorElement>

export function Button(props: ButtonProps | LinkProps | AnchorProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const classes = cn(base, variants[variant], sizes[size], className)
  if ('to' in rest && rest.to) {
    const { to, ...linkRest } = rest as LinkProps
    return (
      <Link to={to} className={classes} {...linkRest}>
        {children}
      </Link>
    )
  }
  if ('href' in rest && rest.href) {
    const { href, ...aRest } = rest as AnchorProps
    return (
      <a href={href} className={classes} {...aRest}>
        {children}
      </a>
    )
  }
  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
