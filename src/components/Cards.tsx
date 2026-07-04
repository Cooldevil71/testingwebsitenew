import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Agent, Article, Industry } from '../data/content'
import { StatusPill } from './UI'

export function AgentCard({ agent }: { agent: Agent }) {
  const Icon = agent.icon
  return (
    <Link className={`agent-card agent-card--${agent.accent}`} to={`/ai-agents/${agent.slug}`}>
      <div className="agent-card__top"><span className="agent-symbol"><Icon aria-hidden="true" /></span><StatusPill tone={agent.accent}>Available role</StatusPill></div>
      <div><span className="agent-card__name">{agent.name}</span><h3>{agent.role}</h3><p>{agent.tagline}</p></div>
      <ul>{agent.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
      <span className="agent-card__link">Explore role <ArrowUpRight aria-hidden="true" size={17} /></span>
    </Link>
  )
}

export function IndustryCard({ industry }: { industry: Industry }) {
  const Icon = industry.icon
  return (
    <Link className={`industry-card industry-card--${industry.accent}`} to={`/solutions/${industry.slug}`}>
      <span className="industry-card__icon"><Icon aria-hidden="true" /></span>
      <div><span>{industry.name}</span><h3>{industry.headline}</h3><p>{industry.description}</p></div>
      <span className="industry-card__link">Explore solution <ArrowUpRight aria-hidden="true" size={17} /></span>
    </Link>
  )
}

export function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <article className="article-card">
      <Link to={`/insights/${article.slug}`}>
        <div className={`article-card__visual article-card__visual--${index + 1}`}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <div aria-hidden="true"><i /><i /><i /><i /></div>
        </div>
        <div className="article-card__body">
          <span className="article-card__meta">Insight · {article.readingLabel}</span>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <span className="article-card__link">Read insight <ArrowUpRight aria-hidden="true" size={17} /></span>
        </div>
      </Link>
    </article>
  )
}
