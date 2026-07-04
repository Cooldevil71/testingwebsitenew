import { Navigate, useParams } from 'react-router-dom'
import { IndustryCard } from '../components/Cards'
import { IndustryScene, WorkflowDiagram } from '../components/Visuals'
import { Breadcrumbs, CheckList, Container, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO, breadcrumbSchema } from '../components/SEO'
import { industries } from '../data/content'

export default function IndustryDetail() {
  const { slug } = useParams()
  const industry = industries.find((item) => item.slug === slug)
  if (!industry) return <Navigate to="/not-found" replace />
  const other = industries.filter((item) => item.slug !== industry.slug).slice(0, 3)
  const workflowNodes: Record<string, string[]> = {
    education: ['Learner Question', 'Approved Content Found', 'Guidance Provided', 'Progress Context Added', 'Trainer Review if Needed'],
    ecommerce: ['Customer Enquiry', 'Issue Understood', 'Order Context Added', 'Action Prepared', 'Exception Escalated'],
    'professional-services': ['New Lead', 'Requirements Captured', 'Opportunity Qualified', 'Internal Review', 'Onboarding Prepared'],
    'real-estate': ['Property Enquiry', 'Requirements Captured', 'Lead Qualified', 'Opportunity Routed', 'Appointment Prepared'],
  }
  return (
    <>
      <SEO title={`${industry.name} AI & Software Solutions`} description={`${industry.headline} Explore practical agents, automation, portals, dashboards, and custom systems for ${industry.name.toLowerCase()}.`} path={`/solutions/${industry.slug}`} jsonLd={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions' }, { name: industry.name, path: `/solutions/${industry.slug}` }])} />
      <section className={`industry-detail-hero industry-detail-hero--${industry.accent}`}><Container><Breadcrumbs items={[{ label: 'Solutions', href: '/solutions' }, { label: industry.name }]} /></Container><PageHero eyebrow={industry.name} title={industry.headline} text={industry.description}><IndustryScene type={industry.slug as 'education' | 'ecommerce' | 'professional-services' | 'real-estate'} /></PageHero></section>

      <section className="section"><Container><div className="content-split"><div><SectionHeader eyebrow="Where friction appears" title="The Repetitive Work Around the Main Work" text="The operating problem is often not the core service. It is the repeated coordination, information handling, and follow-up around it." /><CheckList items={industry.problems} /></div><div><SectionHeader eyebrow="What the system can support" title="Practical Capabilities" text="The right combination depends on the organization, the process, and the controls required." /><CheckList items={industry.solutions} columns={2} /></div></div></Container></section>

      <section className="section section--workflow"><Container><SectionHeader eyebrow="Example workflow" title="A Clear Path From Incoming Work to Useful Outcome" text={industry.scenario} /><WorkflowDiagram label={`${industry.name} workflow`} nodes={workflowNodes[industry.slug]} /></Container></section>

      <section className="section"><Container><div className="industry-system-grid"><IndustryScene type={industry.slug as 'education' | 'ecommerce' | 'professional-services' | 'real-estate'} /><div><SectionHeader eyebrow="System thinking" title="One Shared Operating Picture" text="The strongest solutions connect the user experience to the work behind it: information, statuses, ownership, exceptions, and next actions." /><div className="numbered-points">{['Capture the right context', 'Keep the workflow visible', 'Automate repetitive steps', 'Escalate important exceptions'].map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong></div>)}</div></div></div></Container></section>

      <section className="section section--industries"><Container><SectionHeader eyebrow="Other industries" title="Explore More Operating Environments" /><div className="industry-grid industry-grid--three">{other.map((item) => <IndustryCard key={item.slug} industry={item} />)}</div></Container></section>
      <FinalCTA />
    </>
  )
}
