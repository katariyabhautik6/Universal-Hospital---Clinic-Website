import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { hospitalConfig } from '@/config/hospital.config'

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/** Updates document title, meta description, canonical URL, and Open Graph tags per route. */
export function useDocumentTitle(pageTitle?: string, description?: string): void {
  const { pathname } = useLocation()

  useEffect(() => {
    const formatted = pageTitle
      ? hospitalConfig.seo.titleTemplate.replace('%s', pageTitle)
      : hospitalConfig.name

    document.title = formatted

    const metaDesc = description ?? hospitalConfig.seo.defaultDescription
    const baseUrl = hospitalConfig.siteUrl.replace(/\/+$/, '')
    const canonicalUrl = `${baseUrl}${pathname === '/' ? '/' : pathname}`

    upsertMeta('meta[name="description"]', 'name', 'description', metaDesc)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', formatted)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', metaDesc)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    upsertCanonical(canonicalUrl)
  }, [pageTitle, description, pathname])
}
