// Phase 3: Site-wide navigation, footer, and brand metadata
export const siteConfig = {
  name: "Vexora",
  tagline: "Digital Product & Engineering Studio",
  description:
    "We design and engineer high-performance web applications, brand systems, and scalable software products.",
  email: "hello@vexora.example",
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  cta: {
    label: "Start a Project",
    href: "/contact",
  },
  footerColumns: [
    {
      title: "Studio",
      links: [
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Pricing", href: "/pricing" },
        { label: "About", href: "/about" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/legal/privacy-policy" },
        { label: "Terms of Service", href: "/legal/terms-of-service" },
      ],
    },
  ],
} as const;
