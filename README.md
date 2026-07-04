# Zenvora Labs Website

A production-ready multi-page company website for **Zenvora Labs** — positioned around **AI Agents • Automation • Custom Software**.

The site is built as a static-friendly React application with real routes, centralized content, original technical visuals, responsive navigation, accessible interactions, route-level code splitting, SEO metadata, structured data, and a validated contact form architecture.

## Technology stack

- Vite
- React 18
- TypeScript
- React Router
- Lucide React icons
- Modern CSS with custom properties, Grid, Flexbox, clamp(), aspect-ratio, backdrop-filter, mask-image, and reduced-motion support

## Local setup

Requirements:

- Node.js 20 or newer recommended
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The Vite configuration uses:

```text
http://127.0.0.1:5173
```

If that port is unavailable, Vite may report a different port.

## Production build

```bash
npm run build
```

Optional local production preview:

```bash
npm run preview
```

TypeScript check:

```bash
npm run typecheck
```

## Project structure

```text
src/
  components/       Shared layout, UI, cards, visuals, and SEO utilities
  config/           Central site and contact configuration
  data/             Agents, industries, work concepts, FAQs, and articles
  pages/            Route-level page components
  styles/           Global design system and responsive CSS
public/
  favicon.svg
  og-image.svg
  sitemap.xml
  robots.txt
  llms.txt
AGENTS.md            Permanent project design and engineering rules
PLAN.md              Architecture and implementation plan
README.md            Project documentation
```

## Route structure

- `/`
- `/ai-agents`
- `/ai-agents/sales-agent`
- `/ai-agents/support-agent`
- `/ai-agents/knowledge-agent`
- `/ai-agents/operations-agent`
- `/ai-agents/research-agent`
- `/ai-agents/training-agent`
- `/automation`
- `/custom-software`
- `/solutions`
- `/solutions/education`
- `/solutions/ecommerce`
- `/solutions/professional-services`
- `/solutions/real-estate`
- `/work`
- `/about`
- `/insights`
- `/insights/ai-agent-vs-chatbot`
- `/insights/business-processes-to-automate`
- `/insights/from-spreadsheets-to-custom-software`
- `/contact`
- `/privacy`
- `/terms`
- custom 404 fallback

## Content configuration

Central company settings are in:

```text
src/config/site.ts
```

This includes:

- company name
- positioning
- default description
- canonical site URL
- contact configuration
- CTA labels
- navigation

Agent, industry, work, FAQ, and article content is in:

```text
src/data/content.ts
```

## Images and visuals

This first version intentionally avoids remote image dependencies and hotlinking. It uses original, local code-based technical compositions for:

- AI workflow orchestration
- human handoff
- operational dashboards
- business system transformation
- knowledge/tool relationships
- industry system scenes
- article graphics

The architecture allows licensed local photography to be added later under:

```text
public/images/
```

## Contact form status

The contact form validates required fields and provides useful inline errors.

**No backend is configured.** The form does not pretend to send an email. After successful validation it shows an honest development-mode message explaining that no message has been sent.

Future form integration should be configured through:

```text
src/config/site.ts
```

Do not add a fake success state.

## SEO

Implemented:

- unique route titles and descriptions
- canonical links
- Open Graph metadata
- Twitter card metadata
- Organization schema
- Service schema
- BreadcrumbList schema
- Article schema
- FAQPage schema where visible FAQs exist
- `sitemap.xml`
- `robots.txt`
- `llms.txt`
- default Open Graph visual

Before production deployment, update `siteConfig.url` if the final domain differs from `https://zenvoralabs.com`.

## Static hosting deployment notes

Because this is a React Router SPA, static hosting must rewrite unknown application routes to `index.html`.

Suitable deployment targets include modern static/frontend hosts. Configure SPA fallback routing according to the chosen host.

## Manual GitHub upload

Upload these files and folders:

```text
src/
public/
package.json
package-lock.json
vite.config.ts
tsconfig.json
tsconfig.app.json
tsconfig.node.json
index.html
AGENTS.md
PLAN.md
README.md
.gitignore
```

Do not upload:

```text
node_modules/
dist/
.vite/
.env
.env.*
local logs
temporary files
editor-specific local settings
```

## Important remaining deployment decisions

- final production domain confirmation
- real contact form processing endpoint
- production privacy policy updates after hosting/analytics/form processor choices
- optional local licensed photography layer
- hosting-specific SPA rewrite configuration
