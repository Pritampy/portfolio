import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContactSection } from "@/components/sections/contact-section";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { blogPosts } from "@/data/portfolio";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <React.Suspense
      fallback={
        <div className="container-wrapper section-padding-y">
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="mx-auto h-6 w-28 rounded-md bg-card" />
            <div className="mx-auto h-12 w-4/5 rounded-md bg-card" />
          </div>
        </div>
      }
    >
      <BlogPostContent params={params} />
    </React.Suspense>
  );
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <article className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-12">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All articles
            </Link>
            <p className="section-tagline">
              {post.date} · {post.category} · {post.readTime}
            </p>
            <h1 className="heading-xl">{post.title}</h1>
            <p className="text-base leading-7 text-muted-foreground lg:text-lg">
              {post.excerpt}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_260px]">
            <div className="space-y-10 max-w-3xl">
              {post.sections.map((section) => (
                <section key={section.id} id={section.id} className="space-y-4 scroll-mt-24">
                  <h2 className="font-mono text-2xl font-medium tracking-tight text-foreground">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-7 text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.code && (
                    <pre className="overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-xs leading-6 text-foreground">
                      <code>{section.code.snippet}</code>
                    </pre>
                  )}
                </section>
              ))}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-xl border border-border bg-card p-5 space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  On this page
                </p>
                <ul className="space-y-2 text-sm">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </article>

      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y space-y-8">
          <h2 className="heading-lg">More from the blog</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Card className="h-full transition-colors hover:border-foreground/25">
                  <CardHeader>
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.date} · {item.category}
                    </p>
                    <CardTitle className="pt-1 group-hover:underline underline-offset-4">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.excerpt}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
