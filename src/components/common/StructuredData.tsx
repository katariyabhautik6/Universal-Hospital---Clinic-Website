import { useEffect } from 'react'
import { hospitalConfig } from '@/config/hospital.config'

const SCRIPT_ID = 'hospital-structured-data'

/**
 * Injects JSON-LD `Hospital` schema derived from `hospitalConfig` for SEO.
 * Replacing config values automatically updates search-engine metadata.
 */
export function StructuredData() {
  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Hospital',
      name: hospitalConfig.name,
      description: hospitalConfig.seo.defaultDescription,
      url: hospitalConfig.siteUrl,
      telephone: hospitalConfig.phone,
      email: hospitalConfig.email,
      foundingDate: String(hospitalConfig.establishedYear),
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${hospitalConfig.address.street}, ${hospitalConfig.address.district}`,
        addressLocality: hospitalConfig.address.city,
        addressRegion: hospitalConfig.address.state,
        postalCode: hospitalConfig.address.postalCode,
        addressCountry: 'IN',
      },
      openingHours: 'Mo-Su 00:00-23:59',
      availableLanguage: hospitalConfig.languages,
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: hospitalConfig.emergencyPhone,
          contactType: 'emergency',
          areaServed: hospitalConfig.address.state,
          availableLanguage: hospitalConfig.languages,
        },
        {
          '@type': 'ContactPoint',
          telephone: hospitalConfig.phone,
          contactType: 'customer service',
          areaServed: hospitalConfig.address.state,
          availableLanguage: hospitalConfig.languages,
        },
      ],
    }

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(schema)

    return () => {
      script?.remove()
    }
  }, [])

  return null
}
