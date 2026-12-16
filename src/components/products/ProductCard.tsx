import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import type { Product } from '@/data/products'
import { getProductWhatsAppLink } from '@/config/contact'
import { cn } from '@/lib/utils'

type Props = { product: Product; className?: string }

export function ProductCard({ product, className }: Props) {
  return (
    <article className={cn('group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg', className)}>
      <Link to={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-slate-bg">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <span className="inline-flex rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy shadow-sm">
            {product.category}
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold text-navy">
          <Link to={`/products/${product.slug}`} className="hover:text-teal transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-6 text-muted line-clamp-3">{product.description}</p>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5">
          <Link to={`/products/${product.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal transition-colors">
            View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a
            href={getProductWhatsAppLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-teal hover:bg-teal-light transition-colors"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  )
}
