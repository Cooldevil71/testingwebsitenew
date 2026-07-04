import { DashboardVisual, SystemTransformationVisual } from '../components/Visuals'
import { ButtonLink, CheckList, Container, FAQAccordion, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO, faqSchema } from '../components/SEO'
import { customSoftwareTypes, softwareVisualTabs, systemBeforeAfter } from '../data/content'

const faqs = [
  { question: 'When is custom software a better fit than an off-the-shelf tool?', answer: 'When an important process depends on repeated workarounds, disconnected tools, unusual workflow rules, or manual coordination that standard software does not handle well.' },
  { question: 'Can you replace an important spreadsheet?', answer: 'Yes. The process is mapped first so records, roles, statuses, controls, and reporting needs become explicit before development.' },
  { question: 'Does custom software need to be a large platform?', answer: 'No. A focused application that solves one important operational process can be more useful than a large system with unnecessary scope.' },
  { question: 'Can the system grow later?', answer: 'It should be designed around a maintainable data and component structure so useful extensions can be added without rebuilding everything.' },
  { question: 'Do you build portals and dashboards?', answer: 'Yes. Examples include client portals, employee portals, operational dashboards, tracking systems, and workflow applications.' },
]

export default function CustomSoftware() {
  return (
    <>
      <SEO title="Custom Business Software" description="Custom applications, portals, dashboards, and operational systems built around how your business actually works." path="/custom-software" jsonLd={faqSchema(faqs)} />
      <PageHero eyebrow="Custom Business Software" title="Software Built Around How Your Business Actually Works." text="When an important process becomes too complex for spreadsheets, disconnected tools, or manual follow-up, we build the system that comes next.">
        <DashboardVisual />
      </PageHero>

      <section className="section section--intro-copy"><Container><div className="editorial-intro"><span>Outgrown spreadsheets?</span><h2>A spreadsheet can model a process. It should not have to become your entire operating system.</h2><p>When work depends on hidden formulas, version control, manual reminders, and people remembering what a color means, the business is already asking for a real application.</p></div></Container></section>

      <section className="section"><Container><SectionHeader eyebrow="What we build" title="Focused Software for Real Operational Work" text="The system can be internal, customer-facing, or a combination of both." /><div className="software-type-grid">{customSoftwareTypes.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></div>)}</div></Container></section>

      <section className="section section--workflow"><Container><SectionHeader eyebrow="The transformation" title="From Fragile Coordination to a Shared System" text="The goal is not software for its own sake. It is a clearer process, shared information, and less manual follow-up." /><SystemTransformationVisual before={systemBeforeAfter.before} after={systemBeforeAfter.after} /></Container></section>

      <section className="section"><Container><div className="software-showcase software-showcase--reverse"><div className="software-showcase__copy"><SectionHeader eyebrow="Representative interface" title="A Clear View of Work, Status, and Exceptions" text="Custom interfaces should make the operating picture understandable without requiring users to become technical experts." /><CheckList items={['Role-appropriate views', 'Clear statuses and ownership', 'Visible exceptions', 'Useful reporting', 'Mobile-aware interactions', 'Maintainable workflows']} columns={2} /><ButtonLink href="/contact">Discuss your process</ButtonLink></div><DashboardVisual /></div></Container></section>

      <section className="section section--software-tabs"><Container><SectionHeader eyebrow="System perspectives" title="One Process. Different Views for Different Work." text="A good application can make the same operating system useful to different people." /><div className="software-tab-grid">{softwareVisualTabs.map((tab, index) => { const Icon = tab.icon; return <article key={tab.label}><Icon aria-hidden="true" /><span>View 0{index + 1}</span><h3>{tab.label}</h3><p>{['See active work and exceptions.', 'Keep client context organized.', 'Move tasks through clear stages.', 'Understand progress without rebuilding reports.'][index]}</p></article> })}</div></Container></section>

      <section className="section"><Container><div className="content-split"><div><SectionHeader eyebrow="Our principle" title="Build the Smallest System That Can Do the Job Properly." text="Scope should follow the process. We avoid unnecessary features and focus on the workflow, information, controls, and views that actually reduce friction." /></div><div className="quote-panel"><span>Important statement</span><blockquote>Outgrown spreadsheets? We build the system that comes next.</blockquote><p>That system might be a focused tracker, a portal, an operational application, or a broader command center.</p></div></div></Container></section>

      <section className="section section--faq"><Container><div className="faq-layout"><SectionHeader eyebrow="Custom software FAQ" title="Questions Before Building a Business System" text="Start with the process, not a feature wishlist." /><FAQAccordion items={faqs} /></div></Container></section>
      <FinalCTA />
    </>
  )
}
