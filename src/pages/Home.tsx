import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AgentCard, IndustryCard } from '../components/Cards'
import { DashboardVisual, HeroWorkflow, HumanHandoffVisual, WorkflowDiagram } from '../components/Visuals'
import { ButtonLink, Container, CTAGroup, FAQAccordion, FinalCTA, SectionHeader } from '../components/UI'
import { SEO, faqSchema, organizationSchema } from '../components/SEO'
import { agents, businessProblems, flagshipServices, homeFaqs, industries, processSteps, whyPoints, workItems } from '../data/content'

export default function Home() {
  return (
    <>
      <SEO
        title="AI Agents That Do Real Work"
        description="Zenvora Labs builds practical AI agents, automated workflows, and custom software that help businesses sell, support, and operate more efficiently."
        path="/"
        jsonLd={[organizationSchema, faqSchema(homeFaqs)]}
      />
      <section className="home-hero">
        <Container>
          <div className="home-hero__grid">
            <div className="home-hero__copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> AI Agents • Automation • Custom Software</p>
              <h1>AI Agents That <span>Do Real Work.</span></h1>
              <p className="home-hero__lede">We build intelligent agents, automated workflows, and custom software that help businesses sell, support, and operate more efficiently.</p>
              <CTAGroup primary={{ label: 'Explore AI Solutions', href: '/ai-agents' }} secondary={{ label: 'Book a Discovery Call', href: '/contact' }} />
              <p className="trust-line"><CheckCircle2 aria-hidden="true" size={17} /> Practical AI. Human oversight. Systems built around your business.</p>
            </div>
            <HeroWorkflow />
          </div>
        </Container>
      </section>

      <section className="section section--problem">
        <Container>
          <SectionHeader eyebrow="The operating reality" title="Your Team Should Not Spend Its Best Hours on Repetitive Work." text="Look closely at the work around the work. The repeated questions, manual movement of information, and fragile processes are often where the biggest friction lives." />
          <div className="problem-grid">
            {businessProblems.map((problem, index) => {
              const Icon = problem.icon
              return (
                <article className={`problem-item problem-item--${index + 1}`} key={problem.title}>
                  <div className="problem-item__number">{String(index + 1).padStart(2, '0')}</div>
                  <span className="problem-item__icon"><Icon aria-hidden="true" /></span>
                  <h3>{problem.title}</h3>
                  <p>{problem.text}</p>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="section section--services">
        <Container>
          <SectionHeader eyebrow="Flagship services" title="Build the System Around the Outcome." text="We focus on three connected capabilities: intelligent roles, automated workflows, and software built around the process." />
          <div className="flagship-grid">
            {flagshipServices.map((service, index) => {
              const Icon = service.icon
              return (
                <article className={`flagship-card flagship-card--${index + 1}`} key={service.title}>
                  <div className="flagship-card__visual" aria-hidden="true"><Icon /><span /><span /><span /></div>
                  <div className="flagship-card__content"><span>{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><ButtonLink href={service.href} variant="text">Explore service</ButtonLink></div>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="section section--agents">
        <Container>
          <SectionHeader eyebrow="Specialized AI roles" title="Meet Your Digital Workforce" text="Specialized AI agents designed around real business responsibilities—not novelty conversations." />
          <div className="agent-grid">{agents.map((agent) => <AgentCard key={agent.slug} agent={agent} />)}</div>
          <div className="section-action"><ButtonLink href="/ai-agents" variant="secondary">Explore all AI agents</ButtonLink></div>
        </Container>
      </section>

      <section className="section section--workflow">
        <Container>
          <div className="split-heading"><SectionHeader eyebrow="Controlled automation" title="From Trigger to Outcome" text="A useful workflow makes each step understandable—from the incoming request to the system update." /><p className="side-note">Technology should reduce work—not create another system your team has to manage.</p></div>
          <WorkflowDiagram label="Customer enquiry workflow" nodes={['Customer Enquiry', 'AI Understands', 'Business Context Added', 'Action Prepared', 'Human Approval', 'System Updated']} />
        </Container>
      </section>

      <section className="section section--handoff">
        <Container>
          <div className="handoff-section__grid">
            <div><SectionHeader eyebrow="Human control" title="Autonomous Where Useful. Human Where Important." text="Good automation has boundaries. Routine work can move quickly while uncertainty, exceptions, and important decisions stay visible to people." /><ul className="principle-list">{['Approved knowledge', 'Defined actions', 'Clear boundaries', 'Escalation', 'Approval', 'Controlled workflows'].map((item) => <li key={item}><CheckCircle2 aria-hidden="true" size={17} />{item}</li>)}</ul></div>
            <HumanHandoffVisual />
          </div>
        </Container>
      </section>

      <section className="section section--software">
        <Container>
          <div className="software-showcase">
            <div className="software-showcase__copy">
              <SectionHeader eyebrow="Custom business software" title="When Off-the-Shelf Software Does Not Fit the Way You Work." text="We build focused business applications, portals, workflow tools, dashboards, and operational systems around the process itself." />
              <div className="outgrown-callout"><span>Outgrown spreadsheets?</span><strong>We build the system that comes next.</strong></div>
              <ButtonLink href="/custom-software">Explore Custom Software</ButtonLink>
            </div>
            <DashboardVisual />
          </div>
        </Container>
      </section>

      <section className="section section--industries">
        <Container>
          <SectionHeader eyebrow="Industry focus" title="Practical Systems for Work That Already Exists." text="We bring the same business-first approach to different operating environments." />
          <div className="industry-grid">{industries.map((industry) => <IndustryCard key={industry.slug} industry={industry} />)}</div>
        </Container>
      </section>

      <section className="section section--work-preview">
        <Container>
          <div className="section-title-row"><SectionHeader eyebrow="Selected work" title="Selected Systems and Solution Concepts" text="Representative solution concepts that show how we approach business problems without inventing client results." /><ButtonLink href="/work" variant="secondary">View all concepts</ButtonLink></div>
          <div className="work-preview-grid">
            {workItems.slice(0, 6).map((item, index) => {
              const Icon = item.icon
              return <Link to="/work" className="work-preview-card" key={item.title}><span className="work-preview-card__number">0{index + 1}</span><Icon aria-hidden="true" /><h3>{item.title}</h3><span>{item.type}</span><ArrowRight aria-hidden="true" /></Link>
            })}
          </div>
        </Container>
      </section>

      <section className="section section--process">
        <Container>
          <SectionHeader eyebrow="Our process" title="How We Work" text="Start with the business problem, make the workflow understandable, and build the smallest system that can do the job properly." />
          <div className="process-timeline">{processSteps.map((step) => <article key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
        </Container>
      </section>

      <section className="section section--why">
        <Container>
          <div className="why-grid">
            <div><p className="eyebrow">Why Zenvora Labs</p><h2>We Build Systems, Not AI Theatre.</h2><p>Business outcomes come first. The technology should make work clearer, faster, or easier to manage—and people should understand where control lives.</p></div>
            <div className="why-points">{whyPoints.map((point, index) => <div key={point}><span>0{index + 1}</span><strong>{point}</strong></div>)}</div>
          </div>
        </Container>
      </section>

      <section className="section section--faq">
        <Container>
          <div className="faq-layout"><SectionHeader eyebrow="Common questions" title="Practical Answers About AI and Custom Systems" text="No hype. Just the questions that matter when a business is deciding what should change." /><FAQAccordion items={homeFaqs} /></div>
        </Container>
      </section>
      <FinalCTA />
    </>
  )
}
