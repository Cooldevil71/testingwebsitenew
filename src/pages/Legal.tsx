import { Container } from '../components/UI'
import { SEO } from '../components/SEO'

type LegalProps = { type: 'privacy' | 'terms' }

const content = {
  privacy: {
    title: 'Privacy Policy',
    description: 'Privacy information for the Zenvora Labs website.',
    sections: [
      ['Overview', 'This website presents information about Zenvora Labs services and includes a contact form interface. The current first version does not send contact form data to a backend because no form endpoint is configured.'],
      ['Information you provide', 'When a real form integration is added, information intentionally submitted through the contact form may include your name, company, work email, website, industry, project context, current tools, budget range, and contact preference. The production integration should state where that information is processed and retained.'],
      ['Technical information', 'Standard hosting infrastructure may process basic technical information such as IP address, browser details, and request logs for security and reliability. The exact hosting provider and analytics setup should be documented here when deployment decisions are finalized.'],
      ['Third-party services', 'This site does not currently declare public social profiles, analytics services, advertising trackers, or a contact-form processor. If those services are added, this policy should be updated before or alongside deployment.'],
      ['Data minimization', 'Do not submit passwords, access keys, secrets, or sensitive personal data through the initial contact form. Only provide information needed to discuss the business problem.'],
      ['Changes to this policy', 'This policy should be reviewed whenever the website adds analytics, form processing, authentication, customer accounts, or other data-handling features.'],
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: 'Terms governing use of the Zenvora Labs website.',
    sections: [
      ['Website purpose', 'This website provides general information about Zenvora Labs services, capabilities, and approach. It does not itself create a service agreement or guarantee that a particular project, integration, or outcome is available.'],
      ['No professional guarantee', 'Articles and website content are general business and technology information. Specific projects require discovery, scope, technical review, and a separate written agreement.'],
      ['Intellectual property', 'Website copy, original interface compositions, visual systems, and source materials are protected by applicable intellectual property rules unless otherwise stated. Third-party trademarks remain the property of their owners.'],
      ['Acceptable use', 'You may not attempt to disrupt the website, misuse forms, introduce malicious code, or use the website in a way that violates applicable law.'],
      ['External tools and integrations', 'References to platforms or business tools describe possible solution environments and do not claim certification, partnership, endorsement, or an implemented integration unless explicitly stated in a project agreement.'],
      ['Changes to these terms', 'These terms may be updated as the website, services, hosting environment, or business operations change.'],
    ],
  },
}

export default function Legal({ type }: LegalProps) {
  const page = content[type]
  return <><SEO title={page.title} description={page.description} path={`/${type}`} /><section className="legal-page"><Container><div className="legal-page__header"><span className="eyebrow">Website information</span><h1>{page.title}</h1><p>Last reviewed: July 2026</p></div><div className="legal-content">{page.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}</div></Container></section></>
}
