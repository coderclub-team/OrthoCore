import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MessageCircle, Phone, CheckCircle2, ArrowRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { SEO } from '@/components/common/SEO'
import { BreadcrumbSchema, ProductSchema } from '@/components/common/StructuredData'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { ProductCard } from '@/components/products/ProductCard'
import { getProductBySlug, getRelatedProducts } from '@/data/products'
import { getProductWhatsAppLink, getPhoneLink } from '@/config/contact'

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  if (!product) {
    return (
      <Container className="py-24 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Product Not Found</p>
        <h1 className="mt-4 font-heading text-3xl font-bold text-navy">This product could not be found.</h1>
        <p className="mt-4 text-muted">The product may have been moved or the link may be incorrect.</p>
        <div className="mt-8">
          <Button to="/products" variant="primary"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Products</Button>
        </div>
      </Container>
    )
  }

  const related = getRelatedProducts(product)
  const waLink = getProductWhatsAppLink(product.name)

  return (
    <>
      <SEO title={product.name} description={`${product.name} — ${product.category} supplied by AmmayapparSurgicare in Salem, Tamil Nadu. Enquire for details and availability.`} path={`/products/${product.slug}`} image={product.image} type="product" />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Products', path: '/products' }, { name: product.name, path: `/products/${product.slug}` }]} />
      <ProductSchema name={product.name} description={product.description} image={product.image} url={`https://ammayapparsurgicare.com/products/${product.slug}`} category={product.category} />

      <section className="bg-slate-bg border-b border-line">
        <Container className="py-10 lg:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: product.name }]} />
        </Container>
      </section>

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <div className="aspect-[4/4] bg-slate-bg">
                  <img src={product.image} alt={product.imageAlt} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
                </div>
              </div>
              <p className="mt-4 text-xs text-muted">* Product image is for representation. Actual product may vary. Confirm details with our team.</p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="inline-flex rounded-full bg-teal-light px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-teal">{product.category}</p>
              <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">{product.name}</h1>
              <p className="mt-6 text-lg leading-8 text-muted">{product.description}</p>

              <div className="mt-8 rounded-xl border border-line bg-slate-bg p-6">
                <h2 className="font-heading text-base font-bold text-navy">Product Information</h2>
                <ul className="mt-4 space-y-3">
                  {[
                    'Category: ' + product.category,
                    'Availability and specifications: Available on request',
                    'Supplied by AmmayapparSurgicare, Salem, Tamil Nadu',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted">For detailed technical specifications, material information, and availability, please contact our team.</p>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-7 py-3.5 text-base font-semibold text-white hover:bg-[#1fb85a] transition-colors shadow-sm">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" /> Enquire on WhatsApp
                </a>
                <a href={getPhoneLink()} className="inline-flex items-center justify-center gap-2 rounded-md border border-navy/20 px-7 py-3.5 text-base font-semibold text-navy hover:bg-navy hover:text-white transition-colors">
                  <Phone className="h-5 w-5" aria-hidden="true" /> Call Us
                </a>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-navy transition-colors">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all products
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-slate-bg py-16 lg:py-20 border-t border-line">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Related Products</p>
                <h2 className="mt-3 font-heading text-3xl font-bold text-navy">More in this category</h2>
              </div>
              <Link to="/products" className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-teal transition-colors">
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </Container>
        </section>
      )}
    </>
  )
}
