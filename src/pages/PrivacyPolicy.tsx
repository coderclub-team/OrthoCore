import { Container } from '@/components/common/Container'
import { Breadcrumbs } from '@/components/common/Breadcrumbs'
import { SEO } from '@/components/common/SEO'
import { BreadcrumbSchema } from '@/components/common/StructuredData'
import { siteConfig } from '@/config/site'

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy" description="Privacy policy for AmmayapparSurgicare website enquiries and contact information." path="/privacy-policy" />
      <BreadcrumbSchema items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <section className="bg-slate-bg border-b border-line">
        <Container className="py-14 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} className="mb-6" />
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">Legal</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">Privacy Policy</h1>
            <p className="mt-6 text-lg leading-8 text-muted">How {siteConfig.name} handles information submitted through this website.</p>
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <div className="max-w-3xl space-y-10 text-base leading-8 text-muted">
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">Overview</h2>
              <p className="mt-4">This Privacy Policy explains how {siteConfig.name} ("we", "us", or "our") may collect and use information when you visit our website or contact us through enquiry forms, phone, email, or WhatsApp.</p>
              <p className="mt-4 text-sm text-muted">Note: This is a general website privacy policy template. Please review and finalize with appropriate legal counsel before launch.</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">Information You Provide</h2>
              <p className="mt-4">When you submit an enquiry, we may collect information such as your name, hospital or organization name, phone number, email address, enquiry type, and message content. This information is used to respond to your enquiry and communicate with you about your requirements.</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">How We Use Information</h2>
              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>To respond to product enquiries and business requests.</li>
                <li>To communicate about products, availability, and procurement discussions you initiate.</li>
                <li>To improve our website and customer communication.</li>
              </ul>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">Third-Party Services</h2>
              <p className="mt-4">This website may include links or integrations with third-party services such as Google Maps and WhatsApp. When you use those services, their own privacy policies and terms apply.</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">Data Security</h2>
              <p className="mt-4">We take reasonable steps to handle enquiry information responsibly. However, no method of transmission over the internet is completely secure.</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy">Contact</h2>
              <p className="mt-4">For questions about this policy or your information, contact us at:</p>
              <div className="mt-4 rounded-xl border border-line bg-slate-bg p-6 text-sm">
                <p className="font-semibold text-navy">{siteConfig.name}</p>
                <p className="mt-2">{siteConfig.address}</p>
                <p className="mt-1">Email: {siteConfig.email}</p>
                <p className="mt-1">Phone: {siteConfig.phoneDisplay}</p>
              </div>
            </div>
            <p className="text-sm text-muted border-t border-line pt-6">Last updated: March 2026</p>
          </div>
        </Container>
      </section>
    </>
  )
}
