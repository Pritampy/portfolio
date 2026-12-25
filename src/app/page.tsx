import Link from "next/link";
import { AboutVisual, HeroPortrait, SignatureMark } from "@/components/artwork";
import {
  FadeIn,
  HeroReveal,
  ParallaxFrame,
  ScanDivider,
  TextMaskReveal,
} from "@/components/motion";
import { PortfolioBento } from "@/components/portfolio-bento";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { highlights, projects, siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section>
        <div className="container-wrapper pt-10 pb-0 lg:py-24">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-12">
            <HeroReveal className="flex max-w-2xl flex-col items-center gap-4 text-center lg:items-start lg:gap-5 lg:text-left">
              <SignatureMark />
              <TextMaskReveal immediate delay={0.05}>
                <h1 className="heading-xl text-balance lg:whitespace-pre-line">
                  {siteConfig.heroHeadline}
                </h1>
              </TextMaskReveal>
              <p className="max-w-xl text-base leading-7 text-muted-foreground lg:text-lg">
                {siteConfig.heroBio}
              </p>
              <div className="flex w-full flex-col items-center gap-3 pt-2 lg:w-auto lg:flex-row lg:gap-4">
                <Link
                  href="/#contact"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "w-full lg:w-auto"
                  )}
                >
                  Contact me
                </Link>
                <Link
                  href="/projects"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "lg" }),
                    "w-full text-foreground/90 hover:text-foreground lg:w-auto"
                  )}
                >
                  View projects
                </Link>
              </div>
            </HeroReveal>

            <HeroReveal
              delay={0.12}
              className="flex w-full justify-center lg:w-[640px] lg:shrink-0 lg:justify-end"
            >
              <ParallaxFrame offset={22} className="w-full flex justify-center lg:w-[640px]">
                <HeroPortrait />
              </ParallaxFrame>
            </HeroReveal>
          </div>
        </div>
      </section>
      <ScanDivider />

      {/* Portfolio Bento Grid */}
      <section
        id="projects"
        className="flex min-h-[calc(100vh-4.5rem)] flex-col justify-center scroll-mt-16"
      >
        <div className="container-wrapper py-14 lg:py-16 space-y-10">
          <FadeIn className="mx-auto max-w-2xl space-y-2 text-center">
            <p className="section-tagline">PORTFOLIO</p>
            <TextMaskReveal>
              <h2 className="heading-lg">Discover what I&apos;ve created</h2>
            </TextMaskReveal>
            <p className="text-sm text-muted-foreground lg:text-base">
              Selected web applications, interfaces, and product engineering work.
            </p>
          </FadeIn>

          <PortfolioBento projects={featuredProjects} />

          <div className="flex justify-center pt-2">
            <Link
              href="/projects"
              className={buttonVariants({ variant: "secondary", size: "lg" })}
            >
              View all {projects.length} projects
            </Link>
          </div>
        </div>
      </section>
      <ScanDivider />

      {/* About Section */}
      <section id="about-me">
        <div className="container-wrapper section-padding-y">
          <FadeIn className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16">
            <div className="order-2 w-full max-w-xl lg:order-1">
              <ParallaxFrame offset={20}>
                <AboutVisual />
              </ParallaxFrame>
            </div>

            <div className="order-1 flex max-w-xl flex-col items-start gap-5 lg:order-2">
              <p className="section-tagline">ABOUT</p>
              <TextMaskReveal>
                <h2 className="heading-lg">{siteConfig.aboutHeadline}</h2>
              </TextMaskReveal>
              <div className="space-y-4 text-base leading-7 text-muted-foreground">
                {siteConfig.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/#contact"
                  className={buttonVariants({ variant: "default" })}
                >
                  Contact me
                </Link>
                <Link
                  href="/#projects"
                  className={buttonVariants({ variant: "ghost" })}
                >
                  View projects
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
      <ScanDivider />

      {/* Experience & Education Highlights */}
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-12">
          <FadeIn className="space-y-3">
            <p className="section-tagline">BACKGROUND</p>
            <TextMaskReveal>
              <h2 className="heading-lg">Experience &amp; education</h2>
            </TextMaskReveal>
          </FadeIn>

          <div className="flex flex-col gap-10 md:flex-row md:items-stretch md:gap-12">
            {highlights.map((item, idx) => (
              <FadeIn
                key={item.title}
                delay={idx * 0.1}
                className={cn(
                  "flex flex-1 flex-col justify-between gap-6",
                  idx > 0 && "md:border-l md:border-border md:pl-12"
                )}
              >
                {idx > 0 && <Separator className="md:hidden" />}
                <div className="space-y-3">
                  <p className="section-tagline">{item.tag}</p>
                  <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">
                    {item.headlineBefore}
                    <span className="rounded-xs bg-foreground px-1.5 py-0.5 font-medium text-background">
                      {item.highlight}
                    </span>
                    {item.headlineAfter}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full border border-border bg-card font-mono text-xs font-semibold text-foreground">
                    {item.initials}
                  </span>
                  <div>
                    <p className="font-mono text-sm font-medium text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                  </div>
                </div>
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
