import { ArticleCard } from '../components/Cards'
import { Container, FinalCTA, PageHero, SectionHeader } from '../components/UI'
import { SEO } from '../components/SEO'
import { articles } from '../data/content'

export default function Insights() {
  return (
    <>
      <SEO title="Insights on Practical AI and Business Systems" description="Clear articles about AI agents, business process automation, and the point where spreadsheets should become custom software." path="/insights" />
      <PageHero eyebrow="Insights" title="Clear Thinking About AI, Automation, and Business Systems." text="Practical explanations for teams deciding what to automate, where AI fits, and when a process needs a better system.">
        <div className="insights-visual" aria-hidden="true"><span>AI agents</span><span>Automation</span><span>Custom software</span><i /><i /><i /></div>
      </PageHero>

      <section className="section"><Container><SectionHeader eyebrow="Latest insights" title="Start With the Operating Question" text="No unsupported statistics. No trend-chasing. Just practical frameworks for real business decisions." /><div className="article-grid">{articles.map((article, index) => <ArticleCard key={article.slug} article={article} index={index} />)}</div></Container></section>
      <FinalCTA />
    </>
  )
}
