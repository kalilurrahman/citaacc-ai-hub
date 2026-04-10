import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
}

const SITE_NAME = 'CITAACC AI Insights'
const DEFAULT_DESC = 'The official AI knowledge hub of the CIT Chennai Chapter Alumni Association.'
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&q=80'

export default function SEO({
  title,
  description = DEFAULT_DESC,
  image = DEFAULT_IMAGE,
  url,
  type = 'website',
}: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const fullUrl   = url || (typeof window !== 'undefined' ? window.location.href : '')

  useEffect(() => {
    document.title = fullTitle

    const set = (selector: string, attr: string, val: string) => {
      let el = document.querySelector(selector)
      if (!el) {
        el = document.createElement('meta')
        const parts = selector.match(/\[([^=]+)="([^"]+)"\]/)
        if (parts) { el.setAttribute(parts[1], parts[2]) }
        document.head.appendChild(el)
      }
      el.setAttribute(attr, val)
    }

    set('meta[name="description"]',         'content', description)
    set('meta[property="og:title"]',         'content', fullTitle)
    set('meta[property="og:description"]',   'content', description)
    set('meta[property="og:image"]',         'content', image)
    set('meta[property="og:url"]',           'content', fullUrl)
    set('meta[property="og:type"]',          'content', type)
    set('meta[property="og:site_name"]',     'content', SITE_NAME)
    set('meta[name="twitter:card"]',         'content', 'summary_large_image')
    set('meta[name="twitter:title"]',        'content', fullTitle)
    set('meta[name="twitter:description"]',  'content', description)
    set('meta[name="twitter:image"]',        'content', image)
  }, [fullTitle, description, image, fullUrl, type])

  return null
}
