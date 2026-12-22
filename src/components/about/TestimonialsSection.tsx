import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote, Stethoscope } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { testimonials } from '@/data/testimonials'
import { cn } from '@/lib/utils'

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const update = () => {
    const el = trackRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft < max - 8)
    const children = Array.from(el.children) as HTMLElement[]
    if (!children.length) return
    const center = el.scrollLeft + el.clientWidth / 2
    let nearest = 0
    let dist = Infinity
    children.forEach((child, i) => {
      const c = child.offsetLeft + child.clientWidth / 2
      const d = Math.abs(c - center)
      if (d < dist) {
        dist = d
        nearest = i
      }
    })
    setActive(nearest)
  }

  useEffect(() => {
    update()
    const el = trackRef.current
    if (!el) return
    const onResize = () => update()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const scrollToIndex = (index: number) => {
    const el = trackRef.current
    const child = el?.children[index] as HTMLElement | undefined
    if (!el || !child) return
    el.scrollTo({ left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2, behavior: 'smooth' })
  }

  const scroll = (dir: -1 | 1) => scrollToIndex(Math.min(Math.max(active + dir, 0), testimonials.length - 1))

  return (
    <section className="bg-slate-bg py-20 lg:py-28" aria-labelledby="testimonials-heading">
      <Container>
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div id="testimonials-heading">
              <SectionHeading
                eyebrow="Testimonials"
                title="Trusted by Medical Professionals"
                description="Building trusted relationships with healthcare professionals through quality products and dependable service."
              />
              <p className="mt-4 text-xs leading-6 text-muted">
                Draft testimonials shown for professional review. Published only after review and permission.
              </p>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={() => scroll(-1)}
                disabled={!canPrev}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy shadow-sm transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                disabled={!canNext}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy shadow-sm transition hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          ref={trackRef}
          onScroll={update}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-2 lg:overflow-visible xl:grid-cols-4"
          tabIndex={0}
          aria-label="Doctor testimonials"
        >
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.06} className="min-w-[86%] snap-center sm:min-w-[72%] md:min-w-[46%] lg:min-w-0">
              <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/20 hover:shadow-[0_20px_45px_-20px_rgba(15,41,66,0.28)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-light text-teal ring-1 ring-teal/10">
                    <Stethoscope className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-bg text-teal/70">
                    <Quote className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <blockquote className="mt-6 flex-1">
                  <p className="text-[15px] leading-7 text-muted">
                    <span className="mr-1 font-heading text-2xl leading-none text-teal/50" aria-hidden="true">“</span>
                    {t.quote}
                    <span className="ml-1 font-heading text-2xl leading-none text-teal/50" aria-hidden="true">”</span>
                  </p>
                </blockquote>

                <div className="mt-7 border-t border-line pt-5">
                  <p className="font-heading text-lg font-bold text-navy">{t.name}</p>
                  <p className="mt-1 text-sm font-semibold text-teal">{t.qualification}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{t.institution}</p>
                  <p className="text-sm text-muted">{t.location}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 lg:hidden">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={active === i ? 'true' : undefined}
              className={cn(
                'h-2.5 rounded-full transition-all duration-300',
                active === i ? 'w-7 bg-teal' : 'w-2.5 bg-navy/20 hover:bg-navy/35',
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
