import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { MainLayout } from '@/layouts/MainLayout'
import { HomePage } from '@/pages/HomePage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = hash.slice(1)
    const tryScroll = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return true
      }
      return false
    }

    if (tryScroll()) return

    // Lazy-loaded pages mount shortly after navigation; retry once briefly.
    const timer = window.setTimeout(tryScroll, 180)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function RouteFallback() {
  return (
    <div
      className="min-h-[55vh] py-16 sm:py-24"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-28 rounded-full bg-surface-muted" />
          <div className="h-10 max-w-xl rounded-xl bg-surface-muted" />
          <div className="h-5 max-w-lg rounded-lg bg-surface-muted" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="aspect-[4/3] rounded-[var(--radius-card)] bg-surface-muted" />
            <div className="aspect-[4/3] rounded-[var(--radius-card)] bg-surface-muted" />
            <div className="aspect-[4/3] rounded-[var(--radius-card)] bg-surface-muted" />
          </div>
        </div>
      </div>
    </div>
  )
}

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((mod) => ({ default: mod.AboutPage })),
)
const DepartmentsPage = lazy(() =>
  import('@/pages/DepartmentsPage').then((mod) => ({ default: mod.DepartmentsPage })),
)
const DepartmentDetailPage = lazy(() =>
  import('@/pages/DepartmentDetailPage').then((mod) => ({ default: mod.DepartmentDetailPage })),
)
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((mod) => ({ default: mod.ServicesPage })),
)
const DoctorsPage = lazy(() =>
  import('@/pages/DoctorsPage').then((mod) => ({ default: mod.DoctorsPage })),
)
const DoctorProfilePage = lazy(() =>
  import('@/pages/DoctorProfilePage').then((mod) => ({ default: mod.DoctorProfilePage })),
)
const AppointmentsPage = lazy(() =>
  import('@/pages/AppointmentsPage').then((mod) => ({ default: mod.AppointmentsPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((mod) => ({ default: mod.ContactPage })),
)
const CompliancePage = lazy(() =>
  import('@/pages/CompliancePage').then((mod) => ({ default: mod.CompliancePage })),
)
const OfficialRateCardPage = lazy(() =>
  import('@/pages/OfficialRateCardPage').then((mod) => ({
    default: mod.OfficialRateCardPage,
  })),
)
const PatientInformationPage = lazy(() =>
  import('@/pages/PatientInformationPage').then((mod) => ({
    default: mod.PatientInformationPage,
  })),
)
const TreatmentsPage = lazy(() =>
  import('@/pages/TreatmentsPage').then((mod) => ({ default: mod.TreatmentsPage })),
)
const TreatmentDetailPage = lazy(() =>
  import('@/pages/TreatmentDetailPage').then((mod) => ({ default: mod.TreatmentDetailPage })),
)
const SurgeriesPage = lazy(() =>
  import('@/pages/SurgeriesPage').then((mod) => ({ default: mod.SurgeriesPage })),
)
const SurgeryDetailPage = lazy(() =>
  import('@/pages/SurgeryDetailPage').then((mod) => ({ default: mod.SurgeryDetailPage })),
)
const AdmissionDischargePage = lazy(() =>
  import('@/pages/AdmissionDischargePage').then((mod) => ({
    default: mod.AdmissionDischargePage,
  })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((mod) => ({ default: mod.NotFoundPage })),
)

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/departments/:departmentSlug" element={<DepartmentDetailPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/doctors" element={<DoctorsPage />} />
            <Route path="/doctors/:doctorId" element={<DoctorProfilePage />} />
            <Route path="/appointments" element={<AppointmentsPage />} />
            <Route path="/rates" element={<OfficialRateCardPage />} />
            <Route path="/compliance" element={<CompliancePage />} />
            <Route path="/patient-information" element={<PatientInformationPage />} />
            <Route path="/treatments" element={<TreatmentsPage />} />
            <Route path="/treatments/:treatmentSlug" element={<TreatmentDetailPage />} />
            <Route path="/surgeries" element={<SurgeriesPage />} />
            <Route path="/surgeries/:surgerySlug" element={<SurgeryDetailPage />} />
            <Route path="/admission-discharge" element={<AdmissionDischargePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  )
}
