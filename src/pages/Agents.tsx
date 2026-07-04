import { AgentCard } from '../components/Cards'
import { HumanHandoffVisual, KnowledgeToolsVisual, WorkflowDiagram } from '../components/Visuals'
import { ButtonLink, Container, FAQAccordion, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO, faqSchema } from '../components/SEO'
import { agents, homeFaqs, industries } from '../data/content'

const agentFaqs = homeFaqs.slice(0, 5)

export default function Agents() {
  return (
    <>
      <SEO title="AI Agents for Real Business Work" description="Explore Zenvora Labs AI agent solutions for sales, support, knowledge, operations, research, and training—with human oversight built in." path="/ai-agents" jsonLd={faqSchema(agentFaqs)} />
      <PageHero eyebrow="AI Agents" title="Intelligent Roles Built Around Real Responsibilities." text="An AI agent is most useful when it can understand a request, use approved information, take defined actions, and know when a person should step in.">
        <KnowledgeToolsVisual items={['Approved knowledge', 'Business context', 'Defined actions', 'Human oversight']} />
      </PageHero>

      <section className="section section--intro-copy"><Container><div className="editorial-intro"><span>Not another chatbot</span><h2>Give the system a responsibility—not unlimited freedom.</h2><p>We design agents around a specific role, the information they may use, the actions they may prepare or take, and the situations that should stop for human review.</p></div></Container></section>

      <section className="section section--agents"><Container><SectionHeader eyebrow="Six practical roles" title="Meet the Agent Team" text="Shared principles. Different responsibilities. Each role is designed around a clear business job." /><div className="agent-grid">{agents.map((agent) => <AgentCard key={agent.slug} agent={agent} />)}</div></Container></section>

      <section className="section section--workflow"><Container><SectionHeader eyebrow="How agents work" title="Understand. Add Context. Prepare Action. Escalate When Needed." text="The operating loop is simple enough to explain and strict enough to control." /><WorkflowDiagram nodes={['Request or Trigger', 'Understand Intent', 'Use Approved Context', 'Choose Allowed Step', 'Human Review if Needed', 'Complete or Update']} /></Container></section>

      <section className="section section--handoff"><Container><div className="handoff-section__grid"><div><SectionHeader eyebrow="Oversight by design" title="Human Control Is Part of the Architecture." text="Agents should not guess through uncertainty. The system can pause, preserve context, and move the work to a person at the right moment." /><ButtonLink href="/contact">Discuss an agent workflow</ButtonLink></div><HumanHandoffVisual /></div></Container></section>

      <section className="section"><Container><SectionHeader eyebrow="Where agents fit" title="Business Scenarios, Not Science Projects" text="The same role-based approach can support different operating environments." /><div className="scenario-strip">{industries.map((industry) => { const Icon = industry.icon; return <article key={industry.slug}><Icon aria-hidden="true" /><strong>{industry.name}</strong><p>{industry.scenario}</p><ButtonLink href={`/solutions/${industry.slug}`} variant="text">Explore industry</ButtonLink></article> })}</div></Container></section>

      <section className="section section--faq"><Container><div className="faq-layout"><SectionHeader eyebrow="Agent FAQ" title="What Businesses Usually Need to Know" text="The useful questions are about scope, control, knowledge, actions, and exceptions." /><FAQAccordion items={agentFaqs} /></div></Container></section>
      <FinalCTA />
    </>
  )
}
