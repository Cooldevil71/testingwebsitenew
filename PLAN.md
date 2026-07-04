# Zenvora Labs Implementation Plan

## Project architecture
Vite + React + TypeScript single-page application with React Router. Route modules use shared visual, layout, SEO, FAQ, and content components. Core content lives in centralized data files.

## Route map
- /
- /ai-agents
- /ai-agents/sales-agent
- /ai-agents/support-agent
- /ai-agents/knowledge-agent
- /ai-agents/operations-agent
- /ai-agents/research-agent
- /ai-agents/training-agent
- /automation
- /custom-software
- /solutions
- /solutions/education
- /solutions/ecommerce
- /solutions/professional-services
- /solutions/real-estate
- /work
- /about
- /insights
- /insights/ai-agent-vs-chatbot
- /insights/business-processes-to-automate
- /insights/from-spreadsheets-to-custom-software
- /contact
- /privacy
- /terms
- custom 404

## Component architecture
- Layout: SiteHeader, DesktopNavigation, MobileNavigation, SiteFooter
- Navigation: accessible dropdowns, route-aware links, mobile panel
- UI: ButtonLink, SectionHeader, Breadcrumbs, FAQAccordion, StatusPill
- Cards: AgentCard, ServiceCard, IndustryCard, WorkCard, ArticleCard
- Visuals: HeroWorkflow, WorkflowDiagram, HumanHandoffVisual, DashboardVisual, SystemTransformationVisual
- Forms: ContactForm with client-side validation and honest no-backend state
- SEO: per-route metadata and JSON-LD utility

## Content structure
Central files for site configuration, navigation, agents, industries, work concepts, articles, FAQs, and process content.

## Design system
Dark-first palette, controlled type scale, 4/8px spacing rhythm, restrained borders, technical grid textures, subtle radial light, compact radii, and high-contrast focus states.

## Image strategy
First version uses original local SVG/CSS visual compositions and no remote image dependencies. Industry panels are custom visual scenes rather than hotlinked stock. A future photography layer can be added without architecture changes.

## Animation strategy
CSS-led reveals and status transitions with limited JS state. Animated workflow paths and status pulses stop under prefers-reduced-motion.

## Responsive strategy
Desktop asymmetric layouts become stacked or reordered compositions. Workflows switch from horizontal to vertical. Navigation becomes a large accessible panel with scroll lock and Escape handling.

## SEO strategy
Unique route metadata, canonical-ready site config, Open Graph defaults, structured data, semantic sections, internal linking, sitemap.xml, robots.txt, and llms.txt.

## Development stages
1. Project foundation and rules
2. Design tokens and global layout
3. Shared components and visuals
4. Homepage
5. Service, agent, industry, work, about, insight, legal, and contact routes
6. SEO and static files
7. Responsive and accessibility pass
8. TypeScript and production build

## QA checklist
- Required routes render
- Header dropdowns and mobile panel work
- Escape closes menus
- Body scroll locks on mobile menu
- Keyboard focus is visible
- No horizontal overflow at target widths
- Form errors are useful
- No fake form submission state
- Dynamic SEO updates correctly
- FAQ structured data matches visible content
- No broken local assets
- TypeScript passes
- Production build succeeds
