import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { routeFor, normalisePath } from './routes.tsx'
import './posthog.ts'
import { splitLocale } from './i18n.ts'

/* The prerendered HTML already carries its language; this covers a page rendered from scratch. */
document.documentElement.lang = splitLocale(normalisePath(window.location.pathname)).locale

const container = document.getElementById('root')!
const tree = <StrictMode>{routeFor(window.location.pathname)}</StrictMode>

/* The build prerenders every known route and stamps which one it rendered. When the
   served HTML is this page, hydrate it; when it is not — an unknown URL falls through
   Vercel's catch-all rewrite and gets the homepage shell — render from scratch instead,
   which avoids a hydration mismatch on a page that was never prerendered. */
const prerendered = container.dataset.path
if (prerendered && normalisePath(prerendered) === normalisePath(window.location.pathname)) {
  hydrateRoot(container, tree)
} else {
  container.innerHTML = ''
  createRoot(container).render(tree)
}
