# Zenvora Labs Project Rules

## Brand identity
Zenvora Labs is positioned around practical AI systems that do real work: AI agents, automation, and custom business software. The brand must feel credible, premium, technically capable, and business-first. Never use hype-led AI language, fictional proof, or novelty visuals.

## Design direction
Dark-first enterprise product design with editorial restraint. Use layered surfaces, technical grid details, subtle radial light, strong typography, precise spacing, and original interface compositions. Avoid crypto, gaming, cyberpunk, robot, brain, Matrix, glass-heavy, or template aesthetics.

## Typography
Use Inter as the primary typeface via a reliable system/browser fallback stack. Hero text must stay under roughly 76px desktop and 46px mobile. Use fluid clamp() sizing, balanced headings, readable paragraph measures, and compact navigation.

## Color system
- Background: #07090F
- Raised surface: #0D111A
- Secondary surface: #111725
- Primary text: #F5F7FB
- Secondary text: #AAB3C5
- Muted text: #727D91
- Primary accent: #7657FF
- Secondary accent: #41D9FF
- Limited highlight: #B8FF66
Lime is rare and functional. No beige, gold, or pink as major colors. Avoid excessive purple gradients.

## Spacing and layout
Use a consistent 4/8px rhythm. Prefer max-width containers around 1180–1240px. Avoid giant empty gaps. Section spacing should be fluid and intentional. Not every section belongs in a rounded card.

## Responsive behaviour
Design intentionally for 360, 390, 430, 768, 1024, 1280, 1440, and 1920px. Recompose complex desktop layouts on mobile. Prevent horizontal scroll. Keep controls touch-friendly and headings readable.

## Image and visual usage
Use local assets only. Do not hotlink. Technical visuals must be original React/CSS/SVG compositions. Photography, when added, must be premium, believable, and appropriately licensed. Always set dimensions, use meaningful alt text, and lazy-load below-the-fold media.

## Animation rules
Motion must be calm, precise, and functional: subtle reveals, status transitions, path movement, and small hover shifts. No bouncing, spinning, constant motion, cursor effects, or excessive parallax. Respect prefers-reduced-motion.

## Component architecture
Use reusable layout, navigation, card, visual, form, FAQ, breadcrumb, and SEO components. Keep page content data-driven where it improves consistency. Do not put the site in one giant component. Avoid abstraction with no practical reuse.

## Accessibility
Use semantic HTML, visible focus states, keyboard-operable menus, Escape handling, body scroll lock for mobile navigation, proper labels, useful form errors, adequate contrast, touch-friendly targets, and reduced-motion support. Never rely on hover alone.

## SEO
Every route needs a unique title and description, a logical heading hierarchy, internal links, Open Graph metadata, and social metadata. Use Organization, Service, BreadcrumbList, Article, and FAQPage structured data only when relevant and visible. Maintain sitemap.xml, robots.txt, and llms.txt.

## Content standards
Write clearly, confidently, and practically. Lead with business outcomes. Avoid jargon overload and phrases such as “revolutionary,” “game-changing,” or “unlock the power of AI.” Do not invent clients, results, metrics, testimonials, awards, certifications, locations, team size, or partnerships.

## Coding standards
TypeScript strict mode. Functional React components. Stable keys. Accessible HTML. Centralized configuration and content. No secrets. No backend assumptions. No dead code. Keep dependencies lean.

## QA standards
Before completion, verify all required routes, desktop and mobile navigation, dropdowns, links, forms, unknown routes, responsive layouts, keyboard behaviour, focus states, reduced motion, image loading, console cleanliness, TypeScript, and production build.

## Prohibited patterns
No one-page site, robots, AI brains, crypto visuals, Matrix effects, beige/gold/pink-led palettes, 100px headings, excessive glassmorphism, giant blurry blobs, every section inside cards, fake terminals, fake product screenshots, fake claims, Lorem Ipsum, broken images, or fake form success states.
