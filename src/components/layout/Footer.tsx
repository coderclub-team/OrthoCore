import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Logo } from '@/components/common/Logo'
import { siteConfig } from '@/config/site'
import { getPhoneLink, getWhatsAppLink, getEmailLink, getDirectionsLink } from '@/config/contact'
import { categories } from '@/data/categories'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Quality & Commitment', to: '/quality' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
]

export function Footer() {
  return (
    <footer className="bg-navy text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-300">
              {siteConfig.name} is an orthopedic implants and surgical instruments supplier based in Salem, Tamil Nadu,
              serving healthcare professionals with dependable products and professional support for over 15 years.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors">
                WhatsApp <ArrowUpRight className="h-4 w-4 text-[#7DD3CE]" aria-hidden="true" />
              </a>
              <a href={getDirectionsLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors">
                Get Directions <ArrowUpRight className="h-4 w-4 text-[#7DD3CE]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-slate-300 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Product Categories</h3>
            <ul className="mt-5 space-y-3">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/products?category=${cat.slug}`} className="text-sm text-slate-300 hover:text-white transition-colors">{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={getPhoneLink()} className="group flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3CE]" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}<span className="block text-xs text-slate-400 group-hover:text-slate-300">Call us directly</span></span>
                </a>
              </li>
              <li>
                <a href={getEmailLink()} className="group flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3CE]" aria-hidden="true" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a href={getDirectionsLink()} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-3 text-sm text-slate-300 hover:text-white transition-colors">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3CE]" aria-hidden="true" />
                  <span>{siteConfig.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </Container>
      </div>
    </footer>
  )
}
