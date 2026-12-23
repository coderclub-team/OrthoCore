import { ShieldCheck, Handshake, ClipboardCheck, HeartHandshake, Scale, ArrowRight } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { SEO } from '@/components/common/SEO'
import { BreadcrumbSchema } from '@/components/common/StructuredData'
import { Button } from '@/components/common/Button'

const pillars = [
  { icon: ShieldCheck, title: 'Product Quality', text: 'We take a careful approach to the orthopedic products we supply, focusing on dependable quality that healthcare professionals can rely on.' },
  { icon: ClipboardCheck, title: 'Reliable Supply', text: 'Consistency matters in healthcare. We work to support our customers with dependable product availability and clear communication.' },
  { icon: HeartHandshake, title: 'Customer Support', text: 'We provide responsive, professional assistance to help surgeons, hospitals, and procurement teams find the right solutions.' },
  { icon: Scale, title: 'Responsible Sourcing', text: 'We approach product sourcing with responsibility and care, prioritizing products that meet the expectations of orthopedic practice.' },
  { icon: Handshake, title: 'Long-Term Relationships', text: 'We value trust and professionalism, building lasting relationships with the healthcare professionals and institutions we serve.' },
]

export default function Quality() {
  return (
    <>
      <SEO title="Quality & Commitment" description="AmmayapparSurgicare's commitment to product quality, reliable supply, and professional support for orthopedic healthcare professionals in Salem, Tamil Nadu." path="/quality" />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Quality & Commitment', path: '/quality' }]} />

      <section className="bg-slate-bg border-b border-line">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Quality & Commitment' }]} className="mb-6" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">Quality & Commitment</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Committed to quality. Dedicated to trust.</h1>
            <p className="mt-6 text-lg leading-8 text-muted">
              At AmmayapparSurgicare, quality and reliability are at the core of how we do business. We support orthopedic healthcare professionals with products and service they can depend on.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl border border-line shadow-lg">
                <img src="https://images.unsplash.com/photo-1583911860205-72f8ac8ddcbe?auto=format&fit=crop&w=1200&q=80" alt="Precision surgical instruments reflecting quality and care" loading="lazy" className="h-[380px] w-full object-cover sm:h-[480px]" />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <SectionHeading eyebrow="Our Approach" title="Quality is not a claim. It's a practice." />
              <div className="mt-6 space-y-4 text-base leading-8 text-muted">
                <p>In orthopedic care, the reliability of products matters. We understand the responsibility that comes with supplying implants and surgical instruments to healthcare professionals.</p>
                <p>Our commitment is reflected in how we select products, how we communicate with customers, and how we support every enquiry with professionalism and care.</p>
                <p>We focus on building trust through consistent service, honest communication, and a genuine dedication to the needs of surgeons, hospitals, and procurement teams.</p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-slate-bg py-20 lg:py-28">
        <Container>
          <ScrollReveal>
            <SectionHeading eyebrow="Our Pillars" title="What we stand behind." description="The principles that guide how we serve orthopedic healthcare professionals every day." align="center" className="mx-auto" />
          </ScrollReveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => { const Icon = p.icon; return (
              <ScrollReveal key={p.title} delay={i * 0.05}>
                <div className="h-full rounded-xl border border-line bg-white p-7 shadow-sm">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal"><Icon className="h-6 w-6" aria-hidden="true" /></div>
                  <h3 className="mt-5 font-heading text-xl font-bold text-navy">{p.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{p.text}</p>
                </div>
              </ScrollReveal>
            )})}
            <ScrollReveal delay={0.25}>
              <div className="flex h-full flex-col justify-center rounded-xl bg-navy p-7 text-white shadow-sm">
                <p className="font-heading text-2xl font-bold">15+ Years</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">of experience supporting orthopedic healthcare professionals in and around Salem, Tamil Nadu.</p>
                <div className="mt-6">
                  <Button to="/contact" variant="white" size="md">Talk to Our Team <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  )
}
