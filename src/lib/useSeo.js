/* global __SITE_URL__ */
import { useEffect } from 'react'
import { NOT_FOUND, metaFor } from '../data/seo.js'

function set(selector, tag, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) el = document.head.appendChild(document.createElement(tag))
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

export default function useSeo(path) {
  useEffect(() => {
    const meta = (path && metaFor(path)) || NOT_FOUND
    document.title = meta.title
    set('meta[name="description"]', 'meta', { name: 'description', content: meta.description })
    set('meta[property="og:title"]', 'meta', { property: 'og:title', content: meta.title })
    set('meta[property="og:description"]', 'meta', { property: 'og:description', content: meta.description })
    set('meta[property="og:image"]', 'meta', { property: 'og:image', content: __SITE_URL__ + meta.image })
    if (meta.path) {
      set('link[rel="canonical"]', 'link', { rel: 'canonical', href: __SITE_URL__ + meta.path })
      set('meta[property="og:url"]', 'meta', { property: 'og:url', content: __SITE_URL__ + meta.path })
      document.head.querySelector('meta[name="robots"]')?.remove()
    } else {
      document.head.querySelector('link[rel="canonical"]')?.remove()
      set('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' })
    }
  }, [path])
}
