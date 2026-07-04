import { CheckCircle2 } from 'lucide-react'
import { DashboardVisual, KnowledgeToolsVisual } from '../components/Visuals'
import { Container, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO } from '../components/SEO'
import { workItems } from '../data/content'

export default function Work() {
  return (
    <>
      <SEO title="Selected Systems and Solution Concepts" description="Explore representative Zenvora Labs concepts for operations, customer enquiries, education, knowledge, finance tracking, and AI learning support." path="/work" />
      <PageHero eyebrow="Selected work" title="Selected Systems and Solution Concepts" text="Representative concepts that show how we turn business problems into clearer systems—without inventing client names, results, or performance claims.">
        <DashboardVisual />
      </PageHero>

      <section className="section"><Container><SectionHeader eyebrow="Six system concepts" title="The Challenge Comes First. The Technology Follows." text="Each concept starts with a recognizable operating problem and a focused system response." /><div className="work-list">{workItems.map((item, index) => { const Icon = item.icon; return <article className="work-item" key={item.title}><div className="work-item__index">{String(index + 1).padStart(2, '0')}</div><div className="work-item__visual"><Icon aria-hidden="true" /><span /><span /><span /></div><div className="work-item__content"><span>{item.type}</span><h2>{item.title}</h2><div className="work-item__details"><div><small>Challenge</small><p>{item.challenge}</p></div><div><small>Approach</small><p>{item.approach}</p></div></div><ul>{item.capabilities.map((capability) => <li key={capability}><CheckCircle2 aria-hidden="true" size={15} />{capability}</li>)}</ul></div></article> })}</div></Container></section>

      <section className="section section--why"><Container><div className="why-grid"><div><p className="eyebrow">What these concepts demonstrate</p><h2>Systems Should Make Work Easier to Understand.</h2><p>A useful solution gives people a better operating picture: what arrived, what it means, what happens next, who needs to act, and where exceptions live.</p></div><KnowledgeToolsVisual items={['Business process', 'Shared information', 'Defined workflow', 'Human control']} /></div></Container></section>
      <FinalCTA />
    </>
  )
}
