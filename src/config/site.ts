export const siteConfig = {
  name: 'Zenvora Labs',
  tagline: 'AI Agents • Automation • Custom Software',
  description:
    'Practical AI agents, automated workflows, and custom software built around real business operations.',
  url: 'https://zenvoralabs.com',
  contact: {
    email: '',
    bookingUrl: '/contact',
    formEndpoint: '',
  },
  ctas: {
    primary: 'Explore AI Solutions',
    discovery: 'Book a Discovery Call',
    conversation: 'Start a Conversation',
  },
  social: {} as Record<string, string>,
}

export type NavItem = {
  label: string
  href: string
  children?: { label: string; href: string; description: string }[]
}

export const navigation: NavItem[] = [
  {
    label: 'Services',
    href: '/ai-agents',
    children: [
      { label: 'AI Agents', href: '/ai-agents', description: 'Digital roles built around real responsibilities.' },
      { label: 'AI Automation', href: '/automation', description: 'Connect triggers, decisions, systems, and people.' },
      { label: 'Custom Software', href: '/custom-software', description: 'Business systems built around the way you work.' },
      { label: 'AI-Ready Websites', href: '/solutions', description: 'Business systems with a smarter front door.' },
      { label: 'Learning Solutions', href: '/solutions/education', description: 'Platforms, portals, and AI learning support.' },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'Education & Training', href: '/solutions/education', description: 'Learning support and operations at scale.' },
      { label: 'E-commerce', href: '/solutions/ecommerce', description: 'Automate the work behind every order.' },
      { label: 'Professional Services', href: '/solutions/professional-services', description: 'Less administration. More client work.' },
      { label: 'Real Estate', href: '/solutions/real-estate', description: 'Organize enquiries into useful opportunities.' },
    ],
  },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
]
