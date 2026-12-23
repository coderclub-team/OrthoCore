import { Container } from '@/components/common/Container'
import { Button } from '@/components/common/Button'
import { SEO } from '@/components/common/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" description="The page you requested could not be found." path="/404" noindex />
      <Container className="py-24 sm:py-32 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal">404</p>
        <h1 className="mt-4 font-heading text-4xl font-extrabold text-navy sm:text-5xl">Page not found</h1>
        <p className="mt-5 text-lg text-muted">The page you’re looking for doesn’t exist or has been moved.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button to="/" size="lg">Go to Homepage</Button>
          <Button to="/products" variant="outline" size="lg">Browse Products</Button>
        </div>
      </Container>
    </>
  )
}
