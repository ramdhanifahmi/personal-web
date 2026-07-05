# Fahmi Personal Website — Codex Build Pack

This pack contains the instructions for building a modern personal website using:

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Sanity CMS
- Vercel
- Optional Disqus comments
- Optional Supabase only when dynamic data is truly needed

## Goal

Build a personal website that works as:

- Online CV
- Portfolio
- Blog
- Book notes
- Personal brand hub
- Contact landing page for recruiters and collaborators

The website must be fast, mobile-first, SEO-ready, easy to update from phone through Sanity Studio, and production-ready for Vercel.

## Important product decision

Do not use MDX as the main blogging workflow.

Use Sanity CMS as the main writing workflow so articles can be written, edited, and published from a phone browser.

MDX may be added later only for advanced technical articles that require fully custom React components.

## Supabase decision

Do not add Supabase in the MVP.

Use Supabase later only if the website needs:

- Guestbook
- User accounts
- Saved reactions
- Comment system owned by the site
- Contact form persistence
- Newsletter subscriber database
- Private dashboard

For this MVP, use Sanity for content and Vercel for hosting.

## Suggested file order for Codex

Give Codex these files in this order:

1. `AGENTS.md`
2. `docs/00_MASTER_CODEX_PROMPT.md`
3. `docs/01_PRODUCT_REQUIREMENTS.md`
4. `docs/02_ARCHITECTURE.md`
5. `docs/03_SANITY_CONTENT_MODEL.md`
6. `docs/04_IMPLEMENTATION_PLAN.md`
7. `docs/05_ENV_AND_DEPLOYMENT.md`
8. `docs/06_ACCEPTANCE_CRITERIA.md`
9. `docs/07_CONTENT_OPERATIONS.md`
10. `docs/08_OPTIONAL_FEATURES.md`
11. `docs/09_MOBILE_FIRST_UX.md`
12. `docs/10_PHASED_CODEX_PROMPTS.md`

## Recommended command to start

Paste this into Codex after adding the files into the repository:

```text
Read AGENTS.md and all docs inside /docs. Build the MVP personal website according to the implementation plan. Start from Phase 1 and stop after completing Phase 2 with a summary of changed files, commands run, and remaining tasks.
```

## MVP scope

Build these pages first:

- `/`
- `/about`
- `/resume`
- `/projects`
- `/projects/[slug]`
- `/blog`
- `/blog/[slug]`
- `/book-notes`
- `/now`
- `/uses`
- `/contact`
- `/studio`
- `/sitemap.xml`
- `/robots.txt`

## Non-goals for MVP

Do not build:

- Custom blog editor
- Authentication
- Admin dashboard outside Sanity
- Supabase schema
- Complex newsletter system
- Full analytics dashboard
- Multi-user CMS workflow
- E-commerce
- AI writing assistant

## Mobile-first update

This pack now includes `docs/09_MOBILE_FIRST_UX.md`.

Codex must treat mobile as the primary design target, especially for:

- Homepage
- Blog reading
- Resume scanning
- Project cards
- Navigation
- Code blocks
- Tables
- Images
- Touch targets

## Phased Codex execution

This pack now includes `docs/10_PHASED_CODEX_PROMPTS.md`.

Use it to run Codex phase by phase instead of asking the agent to build the whole website in one run.

Recommended order:

```text
Phase 0 — Repository audit
Phase 1 — Project foundation and mobile-first shell
Phase 2 — Sanity setup and content schemas
Phase 3 — Sanity query layer and data utilities
Phase 4 — Public pages connected to Sanity
Phase 5 — Blog detail and Portable Text renderer
Phase 6 — Project detail, resume polish, and book notes
Phase 7 — SEO, metadata, sitemap, robots, structured data
Phase 8 — Mobile QA, accessibility, and performance polish
Phase 9 — Vercel deployment readiness
Phase 10 — Optional enhancements after MVP
```
