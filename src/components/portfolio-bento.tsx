"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ProjectArtwork } from "@/components/artwork";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function PortfolioBento({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [featuredProject, ...secondaryProjects] = projects;

  const renderCard = (project: Project, isFeatured: boolean, idx: number) => {
    const isActive = activeSlug === project.slug;
    const isDimmed = activeSlug !== null && !isActive;

    return (
      <motion.div
        key={project.slug}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
        whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: prefersReducedMotion ? 0.12 : 0.42,
          delay: idx * 0.06,
          ease: EASE,
        }}
        className={cn(isFeatured && "lg:row-span-2")}
      >
        <motion.div
          animate={{
            opacity: isDimmed ? 0.5 : 1,
            y: prefersReducedMotion ? 0 : isActive ? -3 : 0,
            scale: prefersReducedMotion ? 1 : isDimmed ? 0.992 : 1,
          }}
          whileTap={
            prefersReducedMotion
              ? { opacity: 0.85 }
              : { scale: 0.985, y: 0, transition: { duration: 0.08 } }
          }
          transition={{
            duration: prefersReducedMotion ? 0.1 : 0.24,
            ease: EASE,
          }}
          className="h-full"
        >
          <Link
            href={`/projects/${project.slug}`}
            onMouseEnter={() => setActiveSlug(project.slug)}
            onFocus={() => setActiveSlug(project.slug)}
            onTouchStart={() => setActiveSlug(project.slug)}
            className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Card
              className={cn(
                "flex h-full flex-col justify-between transition-colors duration-200",
                isActive
                  ? "border-foreground/35 bg-card"
                  : "border-border hover:border-foreground/25"
              )}
            >
              <CardHeader className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                        <span
                          aria-hidden="true"
                          className={cn(
                            "size-1.5 rounded-full transition-colors",
                            isActive ? "bg-foreground" : "bg-muted-foreground/60"
                          )}
                        />
                        {project.year}
                      </span>
                      {!project.repoUrl && (
                        <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          <Lock className="size-2.5" aria-hidden="true" />
                          Proprietary
                        </span>
                      )}
                    </div>
                    <CardTitle>{project.title}</CardTitle>
                  </div>
                  <ArrowUpRight
                    className={cn(
                      "mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      isActive &&
                        !prefersReducedMotion &&
                        "translate-x-0.5 -translate-y-0.5 text-foreground"
                    )}
                    aria-hidden="true"
                  />
                </div>
                <CardDescription className="line-clamp-2">
                  {project.shortDescription}
                </CardDescription>
              </CardHeader>
              <CardContent
                className={cn(
                  "px-5 pb-5 pt-0",
                  isFeatured && "flex flex-1 flex-col"
                )}
              >
                <ProjectArtwork
                  image={project.image}
                  alt={project.title}
                  fit="contain"
                  className={
                    isFeatured
                      ? "h-48 min-h-[192px] w-full sm:h-64 lg:h-auto lg:min-h-[400px] lg:flex-1"
                      : "h-48 w-full shrink-0 lg:h-[200px]"
                  }
                />
              </CardContent>
            </Card>
          </Link>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div
      className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:grid-rows-2"
      onMouseLeave={() => setActiveSlug(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActiveSlug(null);
        }
      }}
    >
      {featuredProject && renderCard(featuredProject, true, 0)}
      {secondaryProjects.map((project, idx) =>
        renderCard(project, false, idx + 1)
      )}
    </div>
  );
}
