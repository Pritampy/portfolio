import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";
import { ProjectArtwork } from "@/components/artwork";
import { FadeIn, HoverLift, TextMaskReveal } from "@/components/motion";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/portfolio";

export default function ProjectsIndexPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-12">
          <FadeIn className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="section-tagline">PROJECTS</p>
            <TextMaskReveal>
              <h1 className="heading-xl">Selected engineering work</h1>
            </TextMaskReveal>
            <p className="text-base text-muted-foreground lg:text-lg">
              Production AI, edge computer vision, clinical interoperability, and
              hardware-integrated systems.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, idx) => (
              <FadeIn key={project.slug} delay={idx * 0.05}>
                <HoverLift className="h-full">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Card className="flex h-full flex-col justify-between transition-colors hover:border-foreground/30">
                      <CardHeader className="p-5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                                {project.year}
                              </span>
                              {!project.repoUrl && (
                                <span className="inline-flex items-center gap-1 rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                                  <Lock className="size-2.5" aria-hidden="true" />
                                  Proprietary
                                </span>
                              )}
                            </div>
                            <CardTitle className="group-hover:underline underline-offset-4">
                              {project.title}
                            </CardTitle>
                          </div>
                          <ArrowUpRight
                            className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                            aria-hidden="true"
                          />
                        </div>
                        <CardDescription>{project.shortDescription}</CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-4 px-5 pb-5 pt-0">
                        <ProjectArtwork
                          image={project.image}
                          alt={project.title}
                          fit="contain"
                          className="h-44 w-full"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </HoverLift>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <FaqSection />
    </>
  );
}
