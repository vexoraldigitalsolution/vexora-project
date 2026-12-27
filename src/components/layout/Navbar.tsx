"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Container } from "@/components/ui";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";

/** Sticky top navigation bar with brand mark, desktop links, CTA, and mobile drawer. */
export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-xs"
            >
              V
            </span>
            <span>{siteConfig.name}</span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {siteConfig.navLinks.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-soft text-primary"
                      : "text-muted hover:bg-surface hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button href={siteConfig.cta.href} size="sm">
              {siteConfig.cta.label}
            </Button>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
