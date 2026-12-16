import { Helmet } from 'react-helmet-async'
import { siteConfig } from '@/config/site'

export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: 'Salem, Tamil Nadu, India',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Salem',
      addressRegion: 'Tamil Nadu',
      addressCountry: 'IN',
    },
    // phone/email omitted until verified real values are provided in config
  }
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}
