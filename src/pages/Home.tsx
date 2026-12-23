import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Award, Clock, Users, MapPin, Phone, MessageCircle, BadgeCheck, Wrench, HeartHandshake, Building2 } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { ProductCard } from '@/components/products/ProductCard'
import { SEO } from '@/components/common/SEO'
import { WebSiteSchema } from '@/components/common/StructuredData'
import { siteConfig } from '@/config/site'
import { getWhatsAppLink, getDirectionsLink } from '@/config/contact'
import { categories } from '@/data/categories'
import { getFeaturedProducts } from '@/data/products'

const whyItems = [
  { icon: Clock, title: '15+ Years of Industry Experience', text: 'A long-standing presence in orthopedic product supply, built on consistency and professional relationships.' },
  { icon: BadgeCheck, title: 'Dedicated Orthopedic Focus', text: 'A focused portfolio of orthopedic implants and surgical instruments for clinical and procurement needs.' },
  { icon: ShieldCheck, title: 'Commitment to Product Quality', text: 'Careful attention to product selection and dependable supply for healthcare professionals.' },
  { icon: HeartHandshake, title: 'Reliable Business Support', text: 'Responsive communication and practical support for surgeons, hospitals, and purchase teams.' },
  { icon: Users, title: 'Professional Customer Assistance', text: 'Clear product guidance and enquiry support to help you find the right solution.' },
  { icon: MapPin, title: 'Salem-Based, Accessible Team', text: 'Conveniently located in Salem, Tamil Nadu, with direct contact and easy office navigation.' },
]

export default function Home() {
  const featured = getFeaturedProducts()
  return (
    <>
      <SEO
        title="Orthopedic Implants & Surgical Instruments Supplier in Salem"
        description="AmmayapparSurgicare supplies orthopedic implants and surgical instruments to hospitals and surgeons in Salem, Tamil Nadu. 15+ years of industry experience. Enquire today."
        path="/"
      />
      <WebSiteSchema />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-bg">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--color-background-soft)_0%,var(--color-surface)_50%,var(--color-background)_100%)]" />
        <div className="absolute right-0 top-0 hidden h-full w-1/3 bg-navy/[0.03] lg:block" style={{ clipPath: 'polygon(18% 0,100% 0,100% 100%,0% 100%)' }} />
        <Container className="relative py-16 sm:py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal/20 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-teal shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Trusted Orthopedic Supplier in Salem
              </p>
              <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl">
                Precision-Engineered Solutions for{' '}
                <span className="text-teal">Orthopedic Excellence.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
                Delivering dependable orthopedic implants and surgical instruments to healthcare professionals for over 15 years.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button to="/products" size="lg">
                  Explore Our Products <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="outline" size="lg">
                  Talk to Our Team
                </Button>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
                <div>
                  <p className="font-heading text-2xl font-extrabold text-navy">15+</p>
                  <p className="text-sm text-muted">Years of Experience</p>
                </div>
                <div className="h-10 w-px bg-line hidden sm:block" aria-hidden="true" />
                <div>
                  <p className="font-heading text-2xl font-extrabold text-navy">B2B</p>
                  <p className="text-sm text-muted">Focused Supply Partner</p>
                </div>
                <div className="h-10 w-px bg-line hidden sm:block" aria-hidden="true" />
                <div>
                  <p className="font-heading text-2xl font-extrabold text-navy">Salem</p>
                  <p className="text-sm text-muted">Tamil Nadu, India</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-teal/5 -z-0 hidden lg:block" />
              <div className="relative overflow-hidden rounded-2xl border border-white/60 shadow-[0_24px_60px_-20px_rgba(15,41,66,0.28)]">
                <img
                  src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1200&q=80"
                  alt="Precision orthopedic surgical instruments arranged on a sterile surface"
                  className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[580px]"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/45 via-navy/0 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-white/20 bg-white/95 p-5 backdrop-blur sm:max-w-xs">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal">AmmayapparSurgicare</p>
                  <p className="mt-2 font-heading text-lg font-bold text-navy">Dependable products. Professional support.</p>
                </div>
              </div>
              <div className="absolute -left-4 top-10 hidden rounded-xl border border-line bg-white p-4 shadow-lg lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-light text-teal">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy">Quality Focused</p>
                    <p className="text-xs text-muted">Orthopedic solutions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-y border-line bg-white">
        <Container className="py-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-lg font-bold text-navy">15+ Years of Industry Experience</p>
                <p className="text-sm text-muted">Supporting orthopedic healthcare professionals with dependable surgical solutions.</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-muted">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />Implants</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />Surgical Instruments</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden="true" />Professional Support</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Our Product Range"
                title="Orthopedic products built for clinical confidence."
                description="Explore our range of orthopedic implants and surgical instruments, supplied with a focus on quality, reliability, and professional support."
              />
              <Button to="/products" variant="outline" className="self-start shrink-0">
                View All Products <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 0.05}>
                <Link to={`/products?category=${cat.slug}`} className="group block overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-bg">
                    <img src={cat.image} alt={cat.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-navy group-hover:text-teal transition-colors">{cat.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted line-clamp-2">{cat.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal">
                      Explore Products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-slate-bg py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow="Why Choose AmmayapparSurgicare"
              title="A dependable partner for orthopedic product supply."
              description="Built on experience and professional service, AmmayapparSurgicare supports healthcare providers with products they can trust."
              align="center"
              className="mx-auto"
            />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item, i) => {
              const Icon = item.icon
              return (
                <ScrollReveal key={item.title} delay={i * 0.05}>
                  <div className="h-full rounded-xl border border-line bg-white p-7 shadow-sm">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-bold text-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Featured products */}
      <section className="py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Featured Products"
                title="Selected orthopedic solutions."
                description="A snapshot of our product range. Contact our team for full availability and product details."
              />
              <Button to="/products" variant="outline" className="self-start shrink-0">Browse Catalog</Button>
            </div>
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.05}>
                <ProductCard product={p} />
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted">* Sample catalog listings shown. Product availability and specifications to be confirmed with the AmmayapparSurgicare team.</p>
        </Container>
      </section>

      {/* About preview */}
      <section className="overflow-hidden bg-white py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal className="relative">
              <div className="absolute -left-4 -top-4 h-24 w-24 rounded-2xl bg-teal-light -z-0" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-2xl border border-line shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1200&q=80"
                  alt="Clean modern clinical environment representing professional healthcare standards"
                  loading="lazy"
                  className="h-[360px] w-full object-cover sm:h-[480px]"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 rounded-xl bg-navy p-6 text-white shadow-xl sm:right-6">
                <p className="font-heading text-3xl font-extrabold">15+</p>
                <p className="mt-1 text-sm text-slate-300">Years serving<br />orthopedic care</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <SectionHeading
                eyebrow="About AmmayapparSurgicare"
                title="Experience built on trust. Driven by precision."
                description="AmmayapparSurgicare is an orthopedic implants and surgical instruments supplier based in Salem, Tamil Nadu. For more than 15 years, we have supported surgeons, hospitals, and healthcare providers with dependable products and responsive professional service."
              />
              <div className="mt-8 space-y-4">
                {[
                  'Focused orthopedic product portfolio',
                  'Professional support for hospitals and surgeons',
                  'Reliable supply and responsive communication',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-light text-teal">
                      <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <p className="text-base text-ink">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Button to="/about" size="lg">Learn More About Us <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy py-20">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} aria-hidden="true" />
        <Container className="relative">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Let's Connect</p>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Looking for Reliable Orthopedic Surgical Solutions?
              </h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                Connect with our team to discuss your product requirements. We're here to support hospitals, surgeons, and healthcare professionals.
              </p>
            </div>
            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button to="/contact" variant="white" size="lg">Contact Our Team</Button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/25 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp Us
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Location */}
      <section className="py-20 lg:py-28 bg-slate-bg">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Our Location"
                title="Based in Salem, Tamil Nadu."
                description="Visit or reach out to our team for orthopedic product enquiries, procurement support, and business discussions."
              />
              <div className="mt-8 space-y-5 rounded-xl border border-line bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy">{siteConfig.name}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{siteConfig.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-navy">Call Us</p>
                    <p className="mt-1 text-sm text-muted">{siteConfig.phoneDisplay}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <a
                    href={getDirectionsLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" /> Get Directions
                  </a>
                  <p className="mt-3 text-xs text-muted">Opens Google Maps with directions to our office.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1} className="min-h-[320px]">
              <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                <iframe
                  title="AmmayapparSurgicare location in Salem, Tamil Nadu"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.googleMapsDestination)}&output=embed`}
                  className="h-full min-h-[320px] w-full lg:min-h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  )
}
