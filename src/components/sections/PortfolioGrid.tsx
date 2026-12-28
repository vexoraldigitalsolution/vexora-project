"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge, Card } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { CaseStudy } from "@/types";

interface PortfolioGridProps {
  projects: CaseStudy[];
  categories: string[];
}

/** Interactive category-filterable portfolio grid. */
export function PortfolioGrid({ projects, categories }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter case studies by category"
        className="flex flex-wrap gap-2"
      >
        {categories.map((category) => {
          const isSelected = category === activeCategory;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface-elevated text-muted hover:border-primary/40 hover:text-foreground",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card
            key={project.slug}
            hover
            className="flex flex-col justify-between p-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge variant="accent">{project.category}</Badge>
                <span className="font-mono text-xs font-semibold text-primary">
                  {project.metric}
                </span>
              </div>

              <h2 className="mt-5 text-xl font-bold text-foreground">
                {project.title}
              </h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
                {project.client} &middot; {project.year}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <Link
                href={`/portfolio/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
              >
                Read full case study
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
