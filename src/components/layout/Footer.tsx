import { Clock, Mail, MapPin, PhoneCall } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import { footerNavigation } from '@/config/navigation.config'
import { footerUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { toMailHref, toTelHref } from '@/utilities/storage'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  const { address } = hospitalConfig
  const { language } = useGuidelineLanguage()

  return (
    <footer className="border-t border-[#a8dcb9] bg-gradient-to-b from-[#e4f5ea] via-[#d9f0e2] to-[#cdebd8] text-[#14452a] dark:border-border-subtle dark:from-[#080808] dark:via-[#050505] dark:to-black dark:text-[#e5e5e5] print:hidden">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo showTagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#25573a] dark:text-[#c5dfd0]">
              {footerUiCopy.tagline[language]}
            </p>
          </div>

          {/* Navigation & Departments Columns */}
          {footerNavigation.map((column) => (
            <div key={column.heading} className="lg:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-[#126b39] uppercase dark:text-[#86d3a7]">
                {column.headingI18n?.[language] ?? column.heading}
              </h3>
              <ul className="mt-3.5 space-y-2">
                {column.links.map((link) => (
                  <li key={`${column.heading}-${link.label}`}>
                    <Link
                      to={link.to}
                      className="inline-block text-sm text-[#1e4d33] transition-all duration-200 hover:translate-x-1 hover:text-[#184a8c] dark:text-[#d5e8dc] dark:hover:text-white"
                    >
                      {link.labelI18n?.[language] ?? link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & Hours Column */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#126b39] uppercase dark:text-[#86d3a7]">
              {footerUiCopy.contactHeading[language]}
            </h3>
            <div className="mt-3.5 space-y-2.5 text-sm text-[#1e4d33] dark:text-[#d5e8dc]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#157a42] dark:text-[#86d3a7]" aria-hidden="true" />
                <span>
                  {address.street}, {address.city}, {address.state} {address.postalCode}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-[#157a42] dark:text-[#86d3a7]" aria-hidden="true" />
                <a
                  href={toTelHref(hospitalConfig.phone)}
                  className="tabular-nums transition-colors hover:text-[#184a8c] dark:hover:text-white"
                >
                  {hospitalConfig.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#157a42] dark:text-[#86d3a7]" aria-hidden="true" />
                <a
                  href={toMailHref(hospitalConfig.email)}
                  className="break-all transition-colors hover:text-[#184a8c] dark:hover:text-white"
                >
                  {hospitalConfig.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#157a42] dark:text-[#86d3a7]" aria-hidden="true" />
                <span>{footerUiCopy.hours[language]}</span>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
