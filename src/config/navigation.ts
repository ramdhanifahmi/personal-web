export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Resume", href: "/resume" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Book Notes", href: "/book-notes" },
  { label: "Now", href: "/now" },
  { label: "Uses", href: "/uses" },
  { label: "Contact", href: "/contact" },
];