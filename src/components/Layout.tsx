import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { navigation, siteConfig, type NavItem } from '../config/site'
import { ButtonLink, Container } from './UI'

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="Zenvora Labs home">
      <span className="brand__mark" aria-hidden="true"><span /><span /><span /></span>
      <span className="brand__name">Zenvora <strong>Labs</strong></span>
    </Link>
  )
}

function DesktopNavItem({ item, open, onToggle, onClose }: { item: NavItem; open: boolean; onToggle: () => void; onClose: () => void }) {
  if (!item.children) return <NavLink className="nav-link" to={item.href}>{item.label}</NavLink>
  return (
    <div className={`nav-menu ${open ? 'is-open' : ''}`}>
      <button className="nav-link nav-link--button" type="button" aria-expanded={open} onClick={onToggle}>
        {item.label}<ChevronDown aria-hidden="true" size={15} />
      </button>
      <div className="mega-menu" role="menu">
        <div className="mega-menu__intro">
          <span>Explore {item.label.toLowerCase()}</span>
          <p>Practical systems designed around clear business outcomes.</p>
        </div>
        <div className="mega-menu__links">
          {item.children.map((child) => (
            <Link key={child.href} to={child.href} role="menuitem" onClick={onClose}>
              <strong>{child.label}</strong>
              <span>{child.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpenMenu(null)
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (mobileOpen) requestAnimationFrame(() => closeButtonRef.current?.focus())
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <Container className="site-header__inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <DesktopNavItem key={item.label} item={item} open={openMenu === item.label} onToggle={() => setOpenMenu(openMenu === item.label ? null : item.label)} onClose={() => setOpenMenu(null)} />
          ))}
        </nav>
        <div className="site-header__actions">
          <ButtonLink href="/contact" icon={false}>Book a Call</ButtonLink>
          <button className="mobile-toggle" type="button" onClick={() => setMobileOpen(true)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </button>
        </div>
      </Container>

      <div className={`mobile-panel ${mobileOpen ? 'is-open' : ''}`} id="mobile-navigation" aria-hidden={!mobileOpen}>
        <div className="mobile-panel__top">
          <Brand />
          <button ref={closeButtonRef} className="mobile-toggle" type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X aria-hidden="true" /></button>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <div className="mobile-nav__group" key={item.label}>
              <Link to={item.href} className="mobile-nav__primary">{item.label}</Link>
              {item.children && <div className="mobile-nav__children">{item.children.map((child) => <Link key={child.href} to={child.href}>{child.label}</Link>)}</div>}
            </div>
          ))}
        </nav>
        <div className="mobile-panel__cta">
          <p>Practical AI. Human oversight. Systems built around your business.</p>
          <ButtonLink href="/contact">Book a Discovery Call</ButtonLink>
        </div>
      </div>
      {mobileOpen && <button className="mobile-backdrop" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />}
    </header>
  )
}

function SiteFooter() {
  const services = [
    ['AI Agents', '/ai-agents'], ['AI Automation', '/automation'], ['Custom Software', '/custom-software'], ['Solutions', '/solutions'],
  ]
  const company = [['Work', '/work'], ['About', '/about'], ['Insights', '/insights'], ['Contact', '/contact']]
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Brand />
            <p>{siteConfig.description}</p>
            <span>{siteConfig.tagline}</span>
          </div>
          <div className="site-footer__links"><h3>Services</h3>{services.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}</div>
          <div className="site-footer__links"><h3>Company</h3>{company.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}</div>
          <div className="site-footer__links"><h3>Industries</h3>{navigation[1].children?.map((item) => <Link key={item.href} to={item.href}>{item.label}</Link>)}</div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Zenvora Labs</span>
          <div><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></div>
        </div>
      </Container>
    </footer>
  )
}

export function Layout() {
  const location = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content"><Outlet /></main>
      <SiteFooter />
    </div>
  )
}
