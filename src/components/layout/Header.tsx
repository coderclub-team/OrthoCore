import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Logo } from '@/components/common/Logo'
import { Button } from '@/components/common/Button'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { cn } from '@/lib/utils'
import { getPhoneLink } from '@/config/contact'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Quality & Commitment', to: '/quality' },
  { label: 'Contact Us', to: '/contact' },
]

export function Header() {
  const scrolled = useScrollPosition(10)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const [prevPath, setPrevPath] = useState(location.pathname)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    if (open) setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <header className={cn('sticky top-0 z-50 transition-all duration-300', scrolled ? 'bg-white/96 shadow-[0_1px_0_var(--color-border),0_8px_24px_-12px_rgba(2,31,89,0.12)] backdrop-blur' : 'bg-white/90 backdrop-blur-sm')}>
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative px-3 py-2 text-sm font-medium transition-colors',
                    isActive ? 'text-navy' : 'text-muted hover:text-navy',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span className={cn('absolute inset-x-3 -bottom-[1.35rem] h-0.5 rounded-full bg-teal transition-opacity', isActive ? 'opacity-100' : 'opacity-0')} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={getPhoneLink()}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy hover:bg-teal-light hover:border-teal/30 transition-colors"
              aria-label="Call us"
              title="Call us"
            >
              <Phone className="h-5 w-5 text-teal" aria-hidden="true" />
            </a>
            <Button to="/contact" size="md">Request a Quote</Button>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-navy hover:bg-slate-bg lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile nav */}
      <div className={cn('lg:hidden', open ? 'visible' : 'invisible')} aria-hidden={!open}>
        <div className={cn('fixed inset-0 top-20 z-40 bg-navy/20 backdrop-blur-[2px] transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} onClick={() => setOpen(false)} />
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className={cn(
            'fixed right-0 top-20 z-50 h-[calc(100dvh-5rem)] w-full max-w-sm overflow-y-auto border-l border-line bg-white shadow-xl transition-transform duration-300',
            open ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex flex-col p-6">
            <div className="flex flex-col">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'border-b border-line py-4 text-base font-medium transition-colors',
                      isActive ? 'text-teal' : 'text-navy hover:text-teal',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Button to="/contact" size="lg" className="w-full">Request a Quote</Button>
              <Button href={getPhoneLink()} variant="outline" size="lg" className="w-full">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call Us
              </Button>
            </div>
            <p className="mt-8 text-sm leading-6 text-muted">
              Orthopedic implants and surgical instruments supplier based in Salem, Tamil Nadu.
            </p>
          </div>
        </nav>
      </div>
    </header>
  )
}
