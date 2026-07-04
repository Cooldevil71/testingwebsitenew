import type { ReactNode } from 'react'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`container ${className}`.trim()}>{children}</div>
}

export function ButtonLink({ href, children, variant = 'primary', icon = true }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'text'; icon?: boolean }) {
  return (
    <Link className={`button button--${variant}`} to={href}>
      <span>{children}</span>{icon && <ArrowRight aria-hidden="true" size={17} />}
    </Link>
  )
}

export function CTAGroup({ primary, secondary }: { primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <div className="cta-group">
      <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
      {secondary && <ButtonLink href={secondary.href} variant="secondary">{secondary.label}</ButtonLink>}
    </div>
  )
}

export function SectionHeader({ eyebrow, title, text, align = 'left' }: { eyebrow?: string; title: string; text?: string; align?: 'left' | 'center' }) {
  return (
    <div className={`section-header section-header--${align}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-lede">{text}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, text, children, compact = false }: { eyebrow?: string; title: string; text: string; children?: ReactNode; compact?: boolean }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`}>
      <Container>
        <div className="page-hero__grid">
          <div className="page-hero__copy">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1>{title}</h1>
            <p className="page-hero__lede">{text}</p>
          </div>
          {children && <div className="page-hero__visual">{children}</div>}
        </div>
      </Container>
    </section>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.href ? <Link to={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 && <ChevronRight aria-hidden="true" size={14} />}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function FAQAccordion({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details className="faq-item" key={item.question}>
          <summary>{item.question}<span aria-hidden="true">+</span></summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function CheckList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 | 3 }) {
  return (
    <ul className={`check-list check-list--${columns}`}>
      {items.map((item) => <li key={item}><Check aria-hidden="true" size={16} /><span>{item}</span></li>)}
    </ul>
  )
}

export function StatusPill({ children, tone = 'cyan' }: { children: ReactNode; tone?: 'cyan' | 'violet' | 'lime' }) {
  return <span className={`status-pill status-pill--${tone}`}><span aria-hidden="true" />{children}</span>
}

export function FinalCTA() {
  return (
    <section className="section final-cta">
      <Container>
        <div className="final-cta__inner">
          <div>
            <p className="eyebrow">A better operating system</p>
            <h2>What Would You Stop Doing Manually If You Could?</h2>
            <p>Tell us where work gets repetitive, slow, or difficult to manage. We will help you explore a better system.</p>
          </div>
          <CTAGroup primary={{ label: 'Start a Conversation', href: '/contact' }} secondary={{ label: 'Explore Our Services', href: '/ai-agents' }} />
        </div>
      </Container>
    </section>
  )
}
