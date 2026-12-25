import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, HoverLift } from "@/components/motion";
import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { blogPosts } from "@/data/portfolio";

export default function BlogIndexPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-12">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <p className="section-tagline">BLOG</p>
            <h1 className="heading-xl">Tech thoughts</h1>
            <p className="text-base text-muted-foreground lg:text-lg">
              Notes on frontend architecture, design systems, and building fast products.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, idx) => (
              <FadeIn key={post.slug} delay={idx * 0.06}>
                <HoverLift className="h-full">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <Card className="flex h-full flex-col justify-between transition-colors hover:border-foreground/25">
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
                          <span>{post.category}</span>
                          <span>{post.date}</span>
                        </div>
                        <CardTitle className="pt-2 group-hover:underline underline-offset-4">
                          {post.title}
                        </CardTitle>
                        <CardDescription>{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                        <span>{post.readTime}</span>
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                          aria-hidden="true"
                        />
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
