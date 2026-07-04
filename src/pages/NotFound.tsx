import { ButtonLink, Container } from '../components/UI'
import { SEO } from '../components/SEO'

export default function NotFound() {
  return <><SEO title="Page Not Found" description="The requested Zenvora Labs page could not be found." path="/404" /><section className="not-found"><Container><div className="not-found__code">404</div><p className="eyebrow">Route not found</p><h1>This Workflow Reached a Dead End.</h1><p>The page may have moved, or the address may be incorrect. Return to the main system and continue from there.</p><div className="cta-group"><ButtonLink href="/">Return Home</ButtonLink><ButtonLink href="/contact" variant="secondary">Start a Conversation</ButtonLink></div></Container></section></>
}
