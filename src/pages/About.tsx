import { ArrowRight, Target, Eye, HeartHandshake, ShieldCheck, Clock, MapPin } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Button } from '@/components/common/Button'
import { SEO } from '@/components/common/SEO'
import { BreadcrumbSchema } from '@/components/common/StructuredData'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { TestimonialsSection } from '@/components/about/TestimonialsSection'
import { siteConfig } from '@/config/site'
import { getDirectionsLink } from '@/config/contact'

const values = [
  { icon: ShieldCheck, title: 'Quality Commitment', text: 'We take a careful, responsible approach to the orthopedic products we supply.' },
  { icon: HeartHandshake, title: 'Professional Support', text: 'We work closely with healthcare professionals to understand and support their requirements.' },
  { icon: Clock, title: 'Dependable Service', text: 'Over 15 years of experience built on consistency, responsiveness, and trust.' },
  { icon: Target, title: 'Focused Expertise', text: 'A dedicated focus on orthopedic implants and surgical instruments.' },
]

export default function About() {
  return (
    <>
      <SEO title="About Us" description="Learn about AmmayapparSurgicare, an orthopedic implants and surgical instruments supplier in Salem, Tamil Nadu with over 15 years of industry experience." path="/about" />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]} />

      <section className="bg-slate-bg border-b border-line">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} className="mb-6" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">About AmmayapparSurgicare</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Experience built on trust. Driven by precision.</h1>
            <p className="mt-6 text-lg leading-8 text-muted">
              AmmayapparSurgicare is a Salem-based supplier of orthopedic implants and surgical instruments, supporting healthcare professionals with dependable products and professional service for more than 15 years.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <img src="https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1200&q=80" alt="Precision orthopedic surgical instruments representing AmmayapparSurgicare's product focus" loading="lazy" className="h-[380px] w-full object-cover sm:h-[480px]" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <SectionHeading eyebrow="Who We Are" title="A trusted name in orthopedic product supply." />
              <div className="mt-6 space-y-4 text-base leading-8 text-muted">
                <p>AmmayapparSurgicare serves the orthopedic medical community with a focused range of implants and surgical instruments. Based in Salem, Tamil Nadu, we work with orthopedic surgeons, hospitals, clinics, and procurement teams who value reliability and responsive support.</p>
                <p>Our approach is simple: supply dependable orthopedic products, communicate clearly, and support our customers with the professionalism they expect from an experienced business partner.</p>
                <p>With more than 15 years in the orthopedic medical equipment industry, we understand the importance of quality, consistency, and trust in every interaction.</p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-slate-bg py-20 lg:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <ScrollReveal>
              <div className="h-full rounded-2xl border border-line bg-white p-8 lg:p-10 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal"><Eye className="h-6 w-6" aria-hidden="true" /></div>
                <h2 className="mt-6 font-heading text-2xl font-bold text-navy">Our Business Philosophy</h2>
                <p className="mt-4 text-base leading-8 text-muted">We believe orthopedic product supply is built on trust. Every enquiry, every order, and every relationship matters. Our focus is on being a reliable partner that healthcare professionals can count on for quality products and straightforward support.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="h-full rounded-2xl border border-line bg-navy p-8 lg:p-10 shadow-sm">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-accent"><Target className="h-6 w-6" aria-hidden="true" /></div>
                <h2 className="mt-6 font-heading text-2xl font-bold text-white">Our Commitment</h2>
                <p className="mt-4 text-base leading-8 text-slate-300">We are committed to supporting orthopedic healthcare professionals with dependable implants and instruments, responsive service, and a business relationship grounded in professionalism and integrity.</p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <SectionHeading eyebrow="What Guides Us" title="Built for long-term professional relationships." align="center" className="mx-auto" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => { const Icon = v.icon; return (
              <ScrollReveal key={v.title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-line bg-white p-7 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal"><Icon className="h-6 w-6" aria-hidden="true" /></div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-navy">{v.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{v.text}</p>
                </div>
              </ScrollReveal>
            )})}
          </div>
        </Container>
      </section>

      <TestimonialsSection />

      <section className="border-t border-line bg-slate-bg py-16">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-white p-8 lg:flex-row lg:items-center lg:p-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">Our Location</p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-navy">Serving from {siteConfig.location}</h2>
              <p className="mt-2 text-muted">{siteConfig.address}</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href={getDirectionsLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors">
                <MapPin className="h-4 w-4" aria-hidden="true" /> Get Directions
              </a>
              <Button to="/contact" variant="outline">Contact Our Team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
