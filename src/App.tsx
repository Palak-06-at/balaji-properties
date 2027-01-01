import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { LeadModalProvider } from '@/components/leads/LeadModalProvider'
import { Home } from '@/pages/Home'
import { PropertiesPage } from '@/pages/Properties'
import { PropertyDetailPage } from '@/pages/PropertyDetail'
import { SellPage } from '@/pages/Sell'
import { LocalitiesPage, LocalityPage } from '@/pages/Localities'
import { AboutPage } from '@/pages/About'
import { ContactPage } from '@/pages/Contact'
import { AdminPage } from '@/pages/Admin'
import { PrivacyPage, TermsPage } from '@/pages/Legal'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  return (
    <LeadModalProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/localities" element={<LocalitiesPage />} />
          <Route path="/localities/:slug" element={<LocalityPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Not linked from the navigation on purpose. */}
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/property/:slug" element={<PropertyDetailPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LeadModalProvider>
  )
}
