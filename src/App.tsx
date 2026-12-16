import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingContactActions } from '@/components/contact/FloatingContactActions'
import { ScrollToTop } from '@/components/common/ScrollToTop'
import { OrganizationSchema } from '@/components/common/StructuredData'
import { AppRoutes } from '@/routes/AppRoutes'

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink font-sans">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <ScrollToTop />
      <OrganizationSchema />
      <Header />
      <main id="main-content">
        <AppRoutes />
      </main>
      <Footer />
      <FloatingContactActions />
    </div>
  )
}
