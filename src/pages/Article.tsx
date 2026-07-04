import { Navigate, useParams } from 'react-router-dom'
import { ArticleCard } from '../components/Cards'
import { Breadcrumbs, Container, FinalCTA } from '../components/UI'
import { SEO, breadcrumbSchema } from '../components/SEO'
import { articles } from '../data/content'
import { siteConfig } from '../config/site'

export default function Article() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  if (!article) return <Navigate to="/not-found" replace />
  const related = articles.filter((item) => item.slug !== article.slug).slice(0, 2)
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: { '@type': 'Organization', name: siteConfig.name },
    publisher: { '@type': 'Organization', name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.url}/insights/${article.slug}`,
  }
  return (
    <>
      <SEO title={article.title} description={article.description} path={`/insights/${article.slug}`} type="article" jsonLd={[articleSchema, breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: article.title, path: `/insights/${article.slug}` }])]} />
      <article className="article-page">
        <header className="article-hero"><Container><Breadcrumbs items={[{ label: 'Insights', href: '/insights' }, { label: article.title }]} /><div className="article-hero__inner"><span className="eyebrow">Practical insight · {article.readingLabel}</span><h1>{article.title}</h1><p>{article.excerpt}</p></div></Container></header>
        <Container className="article-layout"><aside className="article-aside"><span>In this article</span><nav>{article.sections.map((section, index) => <a key={section.heading} href={`#section-${index + 1}`}>{section.heading}</a>)}</nav></aside><div className="article-content">{article.sections.map((section, index) => <section id={`section-${index + 1}`} key={section.heading}><span className="article-section-number">{String(index + 1).padStart(2, '0')}</span><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}</section>)}</div></Container>
      </article>
      <section className="section section--related"><Container><h2>Continue Reading</h2><div className="article-grid article-grid--two">{related.map((item, index) => <ArticleCard key={item.slug} article={item} index={index} />)}</div></Container></section>
      <FinalCTA />
    </>
  )
}
