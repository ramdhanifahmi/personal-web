export const siteConfig = {
  name: "Fahmi",
  title: "Fahmi — Software Engineer",
  description:
    "A mobile-first personal website for Fahmi, a software engineer based in Indonesia.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: {
    name: "Fahmi",
    role: "Software Engineer",
    location: "Indonesia",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Email", href: "mailto:hello@example.com" },
  ],
};