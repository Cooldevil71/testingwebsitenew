import { CheckCircle2 } from 'lucide-react'
import { Container, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO } from '../components/SEO'

const principles = [
  ['Start with the process', 'Understand how work really moves before choosing the interface or technology.'],
  ['Keep people in control', 'Make approvals, boundaries, uncertainty, and responsibility visible.'],
  ['Make complexity understandable', 'A user should not need to understand the technical architecture to use the system well.'],
  ['Build for real users', 'Design around the people who must complete the work, not only the people buying the project.'],
  ['Design for change', 'Processes evolve. The system should be maintainable enough to evolve with them.'],
]

export default function About() {
  return (
    <>
      <SEO title="About Zenvora Labs" description="Zenvora Labs builds practical AI, custom applications, learning systems, and operational tools designed to reduce work—not create more of it." path="/about" />
      <PageHero eyebrow="About Zenvora Labs" title="We Build Technology to Reduce Work." text="Our perspective is simple: technology should reduce work—not create another tool your team has to manage.">
        <div className="about-principle-visual"><span>Process</span><i aria-hidden="true" /><span>People</span><i aria-hidden="true" /><span>System</span><i aria-hidden="true" /><strong>Useful outcome</strong></div>
      </PageHero>

      <section className="section section--intro-copy"><Container><div className="editorial-intro"><span>Our perspective</span><h2>Practical AI works best when it becomes part of a better business system.</h2><p>We think across business processes, custom applications, learning systems, operational tools, practical AI, and human-centered design. The goal is not to add more technology. It is to remove friction from work that already matters.</p></div></Container></section>

      <section className="section"><Container><SectionHeader eyebrow="How we think" title="Five Principles Behind the Work" text="These principles guide how we frame problems, design systems, and decide where automation belongs." /><div className="principles-grid">{principles.map(([title, text], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></Container></section>

      <section className="section section--why"><Container><div className="why-grid"><div><p className="eyebrow">What we care about</p><h2>Clear Workflows. Useful Interfaces. Honest Boundaries.</h2><p>We are interested in the details that decide whether a system becomes useful in practice.</p></div><div className="why-points">{['The right problem', 'The actual user', 'The hidden exception', 'The human decision', 'The maintainable system', 'The clear next step'].map((point, index) => <div key={point}><span>0{index + 1}</span><strong>{point}</strong></div>)}</div></div></Container></section>

      <section className="section"><Container><div className="content-split"><div><SectionHeader eyebrow="Business-first technology" title="The Tool Is Not the Strategy." text="A business does not need an AI agent because agents are popular. It needs a better way to handle a specific kind of work. Sometimes that is an agent. Sometimes it is automation, custom software, a portal, or a clearer process." /></div><div className="quote-panel"><span>Core belief</span><blockquote>Technology should reduce work—not create another tool your team has to manage.</blockquote><ul className="mini-checks">{['Practical implementation', 'Human oversight', 'Clear user experience'].map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></div></div></Container></section>
      <FinalCTA />
    </>
  )
}
