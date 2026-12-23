import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { ProductCard } from '@/components/products/ProductCard'
import { SEO } from '@/components/common/SEO'
import { BreadcrumbSchema } from '@/components/common/StructuredData'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { cn } from '@/lib/utils'

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') || 'all'
  const [query, setQuery] = useState('')

  const handleCategory = (slug: string) => {
    if (slug === 'all') {
      searchParams.delete('category')
      setSearchParams(searchParams, { replace: true })
    } else {
      setSearchParams({ category: slug }, { replace: true })
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchCategory = activeCategory === 'all' || p.categoryId === activeCategory
      const matchQuery = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      return matchCategory && matchQuery
    })
  }, [activeCategory, query])

  return (
    <>
      <SEO title="Orthopedic Products" description="Browse AmmayapparSurgicare's orthopedic implants and surgical instruments catalog. Enquire for product details and availability in Salem, Tamil Nadu." path="/products" />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }]} />

      <section className="bg-slate-bg border-b border-line">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} className="mb-6" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">Product Catalog</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Orthopedic implants & surgical instruments.</h1>
            <p className="mt-6 text-lg leading-8 text-muted">Explore our product range. For specifications, availability, and procurement enquiries, connect with our team.</p>
          </div>
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full lg:max-w-md">
              <label htmlFor="product-search" className="block text-sm font-medium text-navy mb-2">Search products</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name or category..."
                  className="w-full rounded-md border border-line bg-white py-3 pl-11 pr-10 text-sm text-ink placeholder:text-slate-400 focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-navy" aria-label="Clear search">
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            <p className="text-sm text-muted">Showing <span className="font-semibold text-navy">{filtered.length}</span> {filtered.length === 1 ? 'product' : 'products'}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <button type="button" onClick={() => handleCategory('all')} className={cn('rounded-full px-4 py-2 text-sm font-medium transition-colors border', activeCategory === 'all' ? 'bg-navy text-white border-navy' : 'bg-white text-muted border-line hover:border-navy/30 hover:text-navy')}>
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategory(cat.slug)}
                className={cn('rounded-full px-4 py-2 text-sm font-medium transition-colors border', activeCategory === cat.slug ? 'bg-navy text-white border-navy' : 'bg-white text-muted border-line hover:border-navy/30 hover:text-navy')}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p, i) => (
                <ScrollReveal key={p.id} delay={Math.min(i * 0.04, 0.2)}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <div className="mt-16 rounded-xl border border-line bg-slate-bg px-6 py-16 text-center">
              <p className="font-heading text-xl font-bold text-navy">No products found</p>
              <p className="mt-2 text-muted">Try a different search term or category.</p>
              <button type="button" onClick={() => { setQuery(''); handleCategory('all') }} className="mt-6 text-sm font-semibold text-teal hover:text-teal-dark underline underline-offset-4">Clear filters</button>
            </div>
          )}

          <div className="mt-14 rounded-xl border border-teal/15 bg-teal-light/50 p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-heading text-lg font-bold text-navy">Need help finding the right product?</p>
                <p className="mt-1 text-sm text-muted">Our team can assist with product details, availability, and procurement requirements.</p>
              </div>
              <a href="/contact" className="inline-flex items-center justify-center rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors shrink-0">Contact Our Team</a>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted">* Sample catalog listings shown for demonstration. Product images, specifications, and availability must be confirmed with the AmmayapparSurgicare team before publication.</p>
        </Container>
      </section>
    </>
  )
}
