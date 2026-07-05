# Sanity setup notes

Required local environment variables are listed in `.env.example`:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`: public Sanity project ID.
- `NEXT_PUBLIC_SANITY_DATASET`: usually `production`.
- `NEXT_PUBLIC_SANITY_API_VERSION`: API date, currently `2026-07-05`.
- `SANITY_API_READ_TOKEN`: private server-only token for draft/authenticated reads later.
- `SANITY_REVALIDATE_SECRET`: private server-only webhook secret later.

Do not expose `SANITY_API_READ_TOKEN` or `SANITY_REVALIDATE_SECRET` in client components.

Studio is mounted at `/studio`. If `NEXT_PUBLIC_SANITY_PROJECT_ID` is missing, the route shows setup guidance instead of crashing the public site.