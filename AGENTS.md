# Project Rules: stick_dev

Every change, feature, or redesign in this repository must follow these rules without exception:

## 1. Anti-AI-Slop Standards
- **Visuals & Motion**: No purple gradients, no pill-shaped buttons (`border-radius: 9999px`), no emoji icons (use `lucide-react` or clean custom SVGs), no cursor animations, and no scroll-reveal/over-the-top scroll animations.
- **Copy & Messaging**: No em dashes (`—` or `&mdash;`), no vague filler copy, and no generic AI phrasing. Keep copy sharp, specific, and grounded in what `stick_dev` actually builds.
- **Zero Fake Content**: Never add placeholder/concept portfolio items, fake reviews or testimonials, fake metrics, or fake customer counters. Only use real, client-provided assets.

## 2. Security & Launch-Readiness
- **No Exposed Secrets**: Never commit `.env` files, API keys, tokens, or credentials. Keep `.env*` ignored in `.gitignore` and keep `.env.example` limited to safe placeholder values.
- **No AI Branding**: Never leave "Made with AI", generator watermarks, or default template tags in UI, metadata, or code comments.
- **Launch Essentials**: Maintain valid `favicon.svg`, clean SEO metadata, and working `/privacy` (Privacy Policy) and `/terms` (Terms & Conditions) routes linked from the footer.
