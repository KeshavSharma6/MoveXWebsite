import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE_URL, getMetaForPath } from '../data/routesMeta'

function setMetaContent(selector, attr, value) {
  const el = document.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export default function RouteMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = getMetaForPath(pathname)
    const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`

    document.title = meta.title
    setMetaContent('meta[name="title"]', 'content', meta.title)
    setMetaContent('meta[name="description"]', 'content', meta.description)
    setMetaContent('meta[property="og:title"]', 'content', meta.title)
    setMetaContent('meta[property="og:description"]', 'content', meta.description)
    setMetaContent('meta[property="og:url"]', 'content', canonicalUrl)
    setMetaContent('meta[name="twitter:title"]', 'content', meta.title)
    setMetaContent('meta[name="twitter:description"]', 'content', meta.description)
    setMetaContent('meta[name="twitter:url"]', 'content', canonicalUrl)
    setMetaContent('link[rel="canonical"]', 'href', canonicalUrl)
  }, [pathname])

  return null
}
