import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Lock } from "lucide-react";
import { ProjectArtwork } from "@/components/artwork";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="container-wrapper section-padding-y">
          <div className="h-8 w-40 rounded-md bg-card" />
          <div className="mt-6 h-12 w-2/3 rounded-md bg-card" />
          <div className="mt-10 h-72 w-full rounded-xl bg-card md:h-[420px]" />
        </div>
      }
    >
      <ProjectDetailContent params={params} />
    </React.Suspense>
  );
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((item) => item.slug !== project.slug);

  return (
    <>
      {/* Project Hero */}
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to projects
          </Link>

          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="section-tagline">
                {project.role} · {project.year}
              </p>
              <h1 className="heading-xl">{project.title}</h1>
              <p className="text-base leading-7 text-muted-foreground lg:text-lg">
                {project.heroSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "default" })}
                >
                  Live site
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "secondary" })}
                >
                  Source code
                </a>
              ) : (
                <a
                  href="#contact"
                  className={buttonVariants({ variant: "secondary" })}
                >
                  <Lock className="size-3.5" aria-hidden="true" />
                  Proprietary · Contact me
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

          <ProjectArtwork
            image={project.image}
            alt={project.title}
            className="h-72 md:h-[420px]"
          />
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <p className="section-tagline">CHALLENGE</p>
                <CardTitle>What needed fixing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                  {project.challenge}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <p className="section-tagline">SOLUTION</p>
                <CardTitle>How it was built</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                  {project.solution}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results & Testimonial */}
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-16">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-4">
              <p className="section-tagline">RESULTS</p>
              <h2 className="heading-lg">{project.resultsHeadline}</h2>
              <p className="text-base leading-7 text-muted-foreground">
                {project.resultsDescription}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border bg-card p-5 text-center"
                >
                  <p className="font-mono text-2xl font-semibold text-foreground">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-6 md:p-10">
            <div className="space-y-4">
              <p className="section-tagline">ARCHITECTURE NOTE</p>
              <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
                Key stack:{" "}
                <span className="rounded-xs bg-foreground px-1.5 py-0.5 font-medium text-background">
                  {project.architectureNote.highlight}
                </span>
              </p>
              <p className="text-base leading-7 text-muted-foreground">
                {project.architectureNote.detail}
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Related Projects */}
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-10">
          <div className="space-y-2">
            <p className="section-tagline">PORTFOLIO</p>
            <h2 className="heading-lg">See other projects</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {relatedProjects.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full transition-colors hover:border-foreground/25">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle>{item.title}</CardTitle>
                      <ArrowUpRight
                        className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    <CardDescription>{item.shortDescription}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ProjectArtwork
                      image={item.image}
                      alt={item.title}
                      className="aspect-[16/9] w-full"
                    />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
      <FaqSection />
    </>
  );
}
