import { useState, type FormEvent, type ChangeEvent } from 'react'
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { SEO } from '@/components/common/SEO'
import { ScrollReveal } from '@/components/common/ScrollReveal'
import { siteConfig } from '@/config/site'
import { getPhoneLink, getWhatsAppLink, getEmailLink, getDirectionsLink, enquiryTypes } from '@/config/contact'
import { cn } from '@/lib/utils'

type FormData = { name: string; organization: string; phone: string; email: string; enquiryType: string; message: string }
type FormErrors = Partial<Record<keyof FormData, string>>

const initial: FormData = { name: '', organization: '', phone: '', email: '', enquiryType: 'Product Enquiry', message: '' }

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Full name is required.'
  if (!data.organization.trim()) errors.organization = 'Hospital / organization name is required.'
  if (!data.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!/^[0-9+\-\s()]{8,20}$/.test(data.phone.trim())) errors.phone = 'Enter a valid phone number.'
  if (!data.email.trim()) errors.email = 'Email address is required.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.'
  if (!data.message.trim()) errors.message = 'Please enter your message.'
  return errors
}

export default function Contact() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
    if (errors[name as keyof FormData]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next = validate(data)
    setErrors(next)
    if (Object.keys(next).length > 0) return

    const subject = encodeURIComponent(`Website Enquiry: ${data.enquiryType} - ${data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nOrganization: ${data.organization}\nPhone: ${data.phone}\nEmail: ${data.email}\nEnquiry Type: ${data.enquiryType}\n\nMessage:\n${data.message}`
    )
    // Fallback: open email client. Replace with API integration when backend is available.
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`
    setStatus('success')
  }

  const inputClass = (hasError?: string) =>
    cn(
      'w-full rounded-md border bg-white px-4 py-3 text-sm text-ink placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-teal/20',
      hasError ? 'border-red-400 focus:border-red-400' : 'border-line focus:border-teal',
    )

  return (
    <>
      <SEO title="Contact Us" description="Contact OrthoCore in Salem, Tamil Nadu for orthopedic implants and surgical instrument enquiries. Call, WhatsApp, or send us a message." path="/contact" />

      <section className="bg-slate-bg border-b border-line">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} className="mb-6" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">Contact Us</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Let's discuss your requirements.</h1>
            <p className="mt-6 text-lg leading-8 text-muted">Reach out to our team for product enquiries, hospital procurement support, or general information.</p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
            <ScrollReveal className="lg:col-span-3">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8 lg:p-10">
                <SectionHeading title="Send us an enquiry" description="Fill in the details below and our team will get back to you." />
                {status === 'success' && (
                  <div className="mt-6 flex items-start gap-3 rounded-lg border border-teal/20 bg-teal-light p-4 text-sm text-navy" role="status">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Your email client was opened with the enquiry details.</p>
                      <p className="mt-1 text-muted">If it didn't open, please contact us directly via WhatsApp or phone. You can also email us at {siteConfig.email}.</p>
                    </div>
                  </div>
                )}
                <form onSubmit={onSubmit} className="mt-8 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-navy">Full Name <span className="text-red-500">*</span></label>
                      <input id="name" name="name" type="text" autoComplete="name" value={data.name} onChange={onChange} className={inputClass(errors.name)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} placeholder="Your full name" />
                      {errors.name && <p id="name-error" className="mt-2 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="organization" className="mb-2 block text-sm font-medium text-navy">Hospital / Organization <span className="text-red-500">*</span></label>
                      <input id="organization" name="organization" type="text" autoComplete="organization" value={data.organization} onChange={onChange} className={inputClass(errors.organization)} aria-invalid={!!errors.organization} aria-describedby={errors.organization ? 'org-error' : undefined} placeholder="Hospital or company name" />
                      {errors.organization && <p id="org-error" className="mt-2 text-xs text-red-600">{errors.organization}</p>}
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-medium text-navy">Phone Number <span className="text-red-500">*</span></label>
                      <input id="phone" name="phone" type="tel" autoComplete="tel" value={data.phone} onChange={onChange} className={inputClass(errors.phone)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'phone-error' : undefined} placeholder="+91 XXXXX XXXXX" />
                      {errors.phone && <p id="phone-error" className="mt-2 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-navy">Email Address <span className="text-red-500">*</span></label>
                      <input id="email" name="email" type="email" autoComplete="email" value={data.email} onChange={onChange} className={inputClass(errors.email)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} placeholder="you@example.com" />
                      {errors.email && <p id="email-error" className="mt-2 text-xs text-red-600">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="enquiryType" className="mb-2 block text-sm font-medium text-navy">Enquiry Type</label>
                    <select id="enquiryType" name="enquiryType" value={data.enquiryType} onChange={onChange} className={inputClass()}>
                      {enquiryTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-navy">Message <span className="text-red-500">*</span></label>
                    <textarea id="message" name="message" rows={5} value={data.message} onChange={onChange} className={inputClass(errors.message)} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} placeholder="Tell us about your product requirement..." />
                    {errors.message && <p id="message-error" className="mt-2 text-xs text-red-600">{errors.message}</p>}
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-7 py-3.5 text-base font-semibold text-white hover:bg-navy-dark transition-colors shadow-sm">
                      <Send className="h-4 w-4" aria-hidden="true" /> Send Enquiry
                    </button>
                    <p className="text-xs text-muted">Or reach us directly on <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-teal underline underline-offset-4">WhatsApp</a>.</p>
                  </div>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="lg:col-span-2">
              <div className="space-y-5">
                <div className="rounded-2xl border border-line bg-navy p-7 text-white">
                  <h2 className="font-heading text-xl font-bold text-white">Contact Information</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">Reach us directly for quick assistance.</p>
                  <div className="mt-6 space-y-5">
                    <a href={getPhoneLink()} className="flex items-start gap-4 group">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7DD3CE]"><Phone className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-sm font-medium text-white group-hover:text-[#A7E8E3] transition-colors">{siteConfig.phoneDisplay}</span><span className="text-xs text-slate-400">Phone</span></span>
                    </a>
                    <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7DD3CE]"><MessageCircle className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-sm font-medium text-white group-hover:text-[#A7E8E3] transition-colors">WhatsApp Us</span><span className="text-xs text-slate-400">Quick chat</span></span>
                    </a>
                    <a href={getEmailLink()} className="flex items-start gap-4 group">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7DD3CE]"><Mail className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-sm font-medium text-white break-all group-hover:text-[#A7E8E3] transition-colors">{siteConfig.email}</span><span className="text-xs text-slate-400">Email</span></span>
                    </a>
                    <a href={getDirectionsLink()} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7DD3CE]"><MapPin className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-sm font-medium text-white group-hover:text-[#A7E8E3] transition-colors">{siteConfig.address}</span><span className="text-xs text-slate-400">Office location</span></span>
                    </a>
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#7DD3CE]"><Clock className="h-5 w-5" aria-hidden="true" /></span>
                      <span><span className="block text-sm font-medium text-white">{siteConfig.workingHours}</span><span className="text-xs text-slate-400">Business hours</span></span>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
                  <iframe
                    title="OrthoCore office location map"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.googleMapsDestination)}&output=embed`}
                    className="h-72 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="p-4 border-t border-line">
                    <a href={getDirectionsLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-dark transition-colors">
                      <MapPin className="h-4 w-4" aria-hidden="true" /> Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>
    </>
  )
}
