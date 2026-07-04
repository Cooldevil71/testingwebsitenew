import { CheckCircle2 } from 'lucide-react'
import { Navigate, useParams } from 'react-router-dom'
import { AgentCard } from '../components/Cards'
import { KnowledgeToolsVisual, WorkflowDiagram } from '../components/Visuals'
import { Breadcrumbs, ButtonLink, CheckList, Container, FAQAccordion, FinalCTA, PageHero, SectionHeader, StatusPill } from '../components/UI'
import { SEO, breadcrumbSchema, faqSchema } from '../components/SEO'
import { agents } from '../data/content'

export default function AgentDetail() {
  const { slug } = useParams()
  const agent = agents.find((item) => item.slug === slug)
  if (!agent) return <Navigate to="/not-found" replace />
  const Icon = agent.icon
  const related = agents.filter((item) => item.slug !== agent.slug).slice(0, 3)
  const steps = [agent.scenario.trigger, ...agent.scenario.steps, agent.scenario.outcome]
  return (
    <>
      <SEO
        title={`${agent.role} — ${agent.tagline}`}
        description={`${agent.description} Explore responsibilities, workflow, tools, human handoff, and ideal business scenarios.`}
        path={`/ai-agents/${agent.slug}`}
        jsonLd={[
          breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'AI Agents', path: '/ai-agents' }, { name: agent.role, path: `/ai-agents/${agent.slug}` }]),
          faqSchema(agent.faqs),
          { '@context': 'https://schema.org', '@type': 'Service', name: agent.role, provider: { '@type': 'Organization', name: 'Zenvora Labs' }, description: agent.description },
        ]}
      />
      <section className={`agent-detail-hero agent-detail-hero--${agent.accent}`}>
        <Container>
          <Breadcrumbs items={[{ label: 'AI Agents', href: '/ai-agents' }, { label: agent.role }]} />
        </Container>
        <PageHero eyebrow={`${agent.name} · ${agent.role}`} title={agent.tagline} text={agent.description}>
          <div className="agent-identity-visual">
            <div className="agent-identity-visual__top"><span className="agent-symbol agent-symbol--large"><Icon aria-hidden="true" /></span><StatusPill tone={agent.accent}>Defined role</StatusPill></div>
            <div className="agent-identity-visual__role"><small>Responsibility</small><strong>{agent.role}</strong></div>
            <div className="agent-identity-visual__capabilities">{agent.capabilities.map((item) => <span key={item}><CheckCircle2 size={15} />{item}</span>)}</div>
          </div>
        </PageHero>
      </section>

      <section className="section"><Container><div className="content-split"><div><SectionHeader eyebrow="The role" title={`What ${agent.name} Is Responsible For`} text="The agent is deliberately scoped around repeatable work, approved context, and clear escalation." /><CheckList items={agent.responsibilities} columns={2} /></div><div className="quote-panel"><span>Core message</span><blockquote>{agent.tagline}</blockquote><p>Useful automation starts with a responsibility that can be described clearly enough for both the business and the user.</p></div></div></Container></section>

      <section className="section section--workflow"><Container><SectionHeader eyebrow="Example scenario" title="See the Role Move Through Real Work" text={agent.scenario.trigger} /><WorkflowDiagram label={`${agent.role} example scenario`} nodes={steps} /><div className="outcome-bar"><strong>Outcome</strong><span>{agent.scenario.outcome}</span></div></Container></section>

      <section className="section"><Container><div className="tools-grid"><div><SectionHeader eyebrow="Information and tools" title="Useful Context. Controlled Access." text="The exact implementation depends on the business environment. The role is designed around approved sources and available actions—not assumed access." /><CheckList items={agent.tools} /></div><KnowledgeToolsVisual items={agent.tools} /></div></Container></section>

      <section className="section section--handoff"><Container><div className="human-boundary"><div><span className="eyebrow">Human handoff</span><h2>Know When a Person Should Step In.</h2><p>{agent.handoff}</p><ButtonLink href="/contact">Design the handoff</ButtonLink></div><div className="boundary-steps"><span>AI handles routine work</span><i aria-hidden="true" /><span>Boundary detected</span><i aria-hidden="true" /><strong>Human review</strong><i aria-hidden="true" /><span>Workflow continues</span></div></div></Container></section>

      <section className="section"><Container><div className="ideal-grid"><SectionHeader eyebrow="Best fit" title={`Where a ${agent.role} Can Be Useful`} text="Fit depends on the process, volume, knowledge quality, and how clearly the business can define exceptions." /><div className="ideal-list">{agent.idealFor.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div></div></Container></section>

      <section className="section section--faq"><Container><div className="faq-layout"><SectionHeader eyebrow={`${agent.name} FAQ`} title="Questions About This Agent Role" text="Scope and control matter more than flashy autonomy." /><FAQAccordion items={agent.faqs} /></div></Container></section>

      <section className="section section--agents"><Container><SectionHeader eyebrow="Other agent roles" title="Build a Digital Team Around Different Responsibilities" /><div className="agent-grid agent-grid--three">{related.map((item) => <AgentCard key={item.slug} agent={item} />)}</div></Container></section>
      <FinalCTA />
    </>
  )
}
