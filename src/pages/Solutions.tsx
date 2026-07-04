import { IndustryCard } from '../components/Cards'
import { IndustryScene } from '../components/Visuals'
import { ButtonLink, Container, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO } from '../components/SEO'
import { industries, solutionCapabilities } from '../data/content'

export default function Solutions() {
  return (
    <>
      <SEO title="Business Solutions" description="Practical AI, automation, portal, learning, Microsoft 365, and e-commerce solutions designed around real business workflows." path="/solutions" />
      <PageHero eyebrow="Business solutions" title="Technology Should Reduce Work—Not Create Another System to Manage." text="We design practical AI and digital systems around real operating problems, then choose the right combination of agents, automation, portals, and custom software.">
        <IndustryScene type="professional-services" />
      </PageHero>

      <section className="section"><Container><SectionHeader eyebrow="Industry focus" title="Different Environments. The Same Business-First Discipline." text="We begin with the work people are already trying to complete." /><div className="industry-grid">{industries.map((industry) => <IndustryCard key={industry.slug} industry={industry} />)}</div></Container></section>

      <section className="section section--supporting-services"><Container><SectionHeader eyebrow="Supporting capabilities" title="Connected Services Around the Core System" text="The main navigation stays focused, but the work often needs supporting capabilities around the central process." /><div className="supporting-service-grid">{solutionCapabilities.map((service) => { const Icon = service.icon; return <article key={service.title}><span className="supporting-service__icon"><Icon aria-hidden="true" /></span><h3>{service.title}</h3><p>{service.text}</p><ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul></article> })}</div></Container></section>

      <section className="section section--why"><Container><div className="why-grid"><div><p className="eyebrow">How we choose the solution</p><h2>Start With the Process. Then Choose the Technology.</h2><p>A chatbot, workflow, portal, dashboard, or custom application is only useful when it solves the right part of the operating problem.</p></div><div className="why-points">{['Understand the work', 'Identify the repeated friction', 'Define human boundaries', 'Design the shared system', 'Build the useful core', 'Improve from real use'].map((point, index) => <div key={point}><span>0{index + 1}</span><strong>{point}</strong></div>)}</div></div></Container></section>

      <section className="section"><Container><div className="solution-crosslink"><div><span>Need something specific?</span><h2>Outgrown spreadsheets, disconnected tools, or repeated admin?</h2><p>Those are often signs that a focused custom system or workflow is worth exploring.</p></div><ButtonLink href="/contact">Tell us what needs to improve</ButtonLink></div></Container></section>
      <FinalCTA />
    </>
  )
}
