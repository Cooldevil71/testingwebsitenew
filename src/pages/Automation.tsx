import { CheckCircle2, GitBranch, ShieldCheck, Sparkles } from 'lucide-react'
import { HumanHandoffVisual, WorkflowDiagram } from '../components/Visuals'
import { CheckList, Container, FAQAccordion, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO, faqSchema } from '../components/SEO'
import { automationExamples, automationUseCases, processSteps } from '../data/content'

const faqs = [
  { question: 'What makes a process suitable for automation?', answer: 'A strong candidate usually has a clear trigger, repeated inputs, understandable rules, recognizable exceptions, and a useful outcome.' },
  { question: 'Does everything need to run automatically?', answer: 'No. Some steps can run automatically, some can be prepared for approval, and some should remain fully human.' },
  { question: 'Can AI and business rules work together?', answer: 'Yes. AI can interpret less-structured information while explicit rules control permissions, routing, thresholds, and high-impact actions.' },
  { question: 'What happens when information is missing?', answer: 'The workflow can request the missing information, pause, or route the case for review rather than silently continuing.' },
  { question: 'Can you automate a process that currently runs through email and spreadsheets?', answer: 'Often, yes. We first map the actual process, including the hidden follow-up work and exceptions, before choosing the new workflow.' },
]

export default function Automation() {
  return (
    <>
      <SEO title="AI Workflow Automation" description="Connect information, AI, business rules, systems, and human decisions into workflows that keep real business work moving." path="/automation" jsonLd={faqSchema(faqs)} />
      <PageHero eyebrow="AI Workflow Automation" title="Your Repetitive Work Should Run Itself." text="We connect information, AI, business rules, and human decisions into workflows that keep work moving.">
        <div className="automation-hero-visual">
          <div className="automation-core"><Sparkles aria-hidden="true" /><strong>AI + rules</strong><span>Controlled orchestration</span></div>
          <div className="automation-ring" aria-hidden="true" />
          <span className="automation-chip automation-chip--1"><GitBranch size={16} /> Trigger</span>
          <span className="automation-chip automation-chip--2"><ShieldCheck size={16} /> Approval</span>
          <span className="automation-chip automation-chip--3"><CheckCircle2 size={16} /> Outcome</span>
        </div>
      </PageHero>

      <section className="section section--intro-copy"><Container><div className="editorial-intro"><span>The manual work problem</span><h2>Most repetitive processes are not one task. They are a chain of small tasks.</h2><p>Someone receives information, interprets it, copies it, checks a rule, updates a tool, sends a message, and remembers what comes next. Automation works best when that whole chain is designed as a system.</p></div></Container></section>

      <section className="section section--workflow"><Container><SectionHeader eyebrow="Three workflow examples" title="Turn Repeated Coordination Into a Clear Operating Flow" text="Each workflow combines a trigger, interpretation, rules, updates, and visible exceptions." /><div className="automation-example-stack">{automationExamples.map((example) => <article key={example.title}><div className="automation-example__heading"><span>{example.title}</span><strong>{example.nodes[0]} → {example.nodes.at(-1)}</strong></div><WorkflowDiagram label={example.title} nodes={example.nodes} /></article>)}</div></Container></section>

      <section className="section"><Container><div className="formula-grid"><div><SectionHeader eyebrow="The operating model" title="AI + Rules + Systems + People" text="Different parts of a process need different kinds of control." /></div><div className="formula-cards">{[
        ['AI', 'Understand less-structured information and prepare useful context.'],
        ['Rules', 'Control thresholds, permissions, routing, and predictable decisions.'],
        ['Systems', 'Store records, update statuses, and make work visible.'],
        ['People', 'Handle judgment, exceptions, approvals, and accountability.'],
      ].map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></Container></section>

      <section className="section section--handoff"><Container><div className="handoff-section__grid"><div><SectionHeader eyebrow="Human approval" title="Automate the Routine. Pause at the Important Moment." text="An approval is not a weakness in the workflow. It is a deliberate control point for decisions that deserve human judgment." /><CheckList items={['High-impact actions can pause', 'Context arrives with the review', 'Approvers can edit or redirect', 'The workflow continues after the decision']} /></div><HumanHandoffVisual /></div></Container></section>

      <section className="section"><Container><SectionHeader eyebrow="Automation use cases" title="Where Repetitive Work Commonly Appears" text="The right starting point is a process with enough repetition to matter and enough clarity to improve." /><div className="use-case-cloud">{automationUseCases.map((item, index) => <span key={item} className={index % 4 === 0 ? 'is-emphasis' : ''}>{item}</span>)}</div></Container></section>

      <section className="section section--process"><Container><SectionHeader eyebrow="How we approach automation" title="Map the Work Before Choosing the Tools" text="A process becomes easier to automate when its triggers, decisions, actions, and exceptions are visible." /><div className="process-timeline">{processSteps.map((step) => <article key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div></Container></section>

      <section className="section section--faq"><Container><div className="faq-layout"><SectionHeader eyebrow="Automation FAQ" title="Questions About Building Reliable Workflows" text="Good automation is defined by its boundaries as much as its speed." /><FAQAccordion items={faqs} /></div></Container></section>
      <FinalCTA />
    </>
  )
}
