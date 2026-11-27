import aboutRaw from '../content/about.md?raw'
import blogIntroRaw from '../content/blog-intro.md?raw'
import contactRaw from '../content/contact.md?raw'
import homeRaw from '../content/home.md?raw'
import portfolioRaw from '../content/portfolio.md?raw'
import pressKitRaw from '../content/press-kit.md?raw'
import { showInNav } from './markdown'

export type NavItem = {
  to: string
  label: string
  end?: boolean
}

/** Fixed order; visibility comes from each page’s `show_in_nav` frontmatter. */
const pageNavDefs: Array<NavItem & { raw: string; defaultVisible: boolean }> = [
  { to: '/', label: 'Home', end: true, raw: homeRaw, defaultVisible: true },
  { to: '/about', label: 'About', raw: aboutRaw, defaultVisible: false },
  { to: '/blog', label: 'Blog', raw: blogIntroRaw, defaultVisible: true },
  { to: '/portfolio', label: 'Portfolio', raw: portfolioRaw, defaultVisible: false },
  { to: '/press-kit', label: 'Press kit', raw: pressKitRaw, defaultVisible: false },
  { to: '/contact', label: 'Contact', raw: contactRaw, defaultVisible: true },
]

export const navItems: NavItem[] = pageNavDefs
  .filter((item) => showInNav(item.raw, item.defaultVisible))
  .map(({ to, label, end }) => ({ to, label, end }))
