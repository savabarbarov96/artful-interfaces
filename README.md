# AutomationAid

AutomationAid builds practical websites, business software, and AI-assisted workflows for companies that want cleaner operations without unnecessary complexity.

We are a transparent technology partner. That means we explain what we are building, why it matters, what it costs, and where automation is actually useful. Our goal is not to hide behind buzzwords. Our goal is to help clients understand their systems, improve them, and keep ownership of the result.

## What We Do

AutomationAid focuses on digital tools that make day-to-day business work faster, clearer, and easier to manage:

- Websites and landing pages for service businesses
- E-commerce storefronts and product experiences
- Housing, booking, and operational software
- AI integrations for repetitive workflows
- Automation between existing tools, forms, CRMs, email, and internal processes
- Technical consulting for teams that need a clear implementation path

## Company Goals

Our work is guided by a few simple goals:

- Build software that solves real business problems, not demo problems.
- Keep clients informed with clear scope, visible tradeoffs, and honest timelines.
- Use automation where it reduces manual work, errors, or response time.
- Keep interfaces simple enough for real teams to use every day.
- Create systems that can grow without locking the client into confusion.

## How We Work

We prefer direct communication and visible progress. A typical project starts with understanding the business process, then moves into a focused build with working previews, feedback, and iteration.

We care about:

- Clear requirements before building
- Fast prototypes when the idea needs validation
- Maintainable code over fragile shortcuts
- Responsive design across desktop and mobile
- SEO basics, performance, accessibility, and clean content structure
- Practical documentation so future changes are easier

## This Repository

This repository contains the AutomationAid website, service pages, and Bulgarian blog.

The application is built with:

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui components

## Project Structure

```text
src/                  Frontend application source
src/components/       Shared UI and page sections
src/pages/            Main website and service landing pages
public/               Static public assets
scripts/              Build and SEO helper scripts
deploy/nginx/         Production Nginx routing
dist/                 Production build output
```

## Local Development

Install dependencies:

```sh
npm install
```

Run the frontend:

```sh
npm run dev
```

Build the production site:

```sh
npm run build
```

Preview the production build:

```sh
npm run preview
```

Run tests:

```sh
npm run test
```

## Optional analytics and demo embed

The privacy controls remember the visitor’s choices in first-party local storage for 180 days. The live shop demo iframe loads only with permission. The direct link to the demo remains available.

Plausible pageviews are off by default. To make site statistics available as a separate opt-in, set `VITE_ANALYTICS_DOMAIN` to the configured site in Plausible and rebuild:

```
VITE_ANALYTICS_DOMAIN=automationaid.eu
```

The site sends pageview events to the Plausible Events API only after consent and stops sending them when consent is withdrawn. Page URLs omit query parameters and fragments. The public website uses locally hosted fonts. Their license texts are in `public/fonts`.

## Production

AutomationAid runs on `Hetzner-main`, administered through `aa-cli`. Nginx serves the frontend build from `/var/www/automation-aid/dist` and proxies `/api/` to the separate `automationaid-api.service`. The API reads its credentials and `CONTACT_RECIPIENT` from its server environment file.

Build and test a release in a separate directory. Keep the previous `dist` and Nginx configuration before activation. Run `nginx -t` before reload, then verify the homepage, blog, sitemap, redirects, and `/api/health` through HTTPS.

Blog content lives in `src/pages/blog/blog-data.json`. The production build generates the blog HTML and sitemap entries from this data.

## Transparency

We want the public-facing code and content around AutomationAid to reflect how we work with clients: clear, direct, and easy to verify. If something is important to the business, it should be understandable by the business.
