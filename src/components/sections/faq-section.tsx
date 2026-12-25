import Link from "next/link";
import { FadeIn } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { faqs } from "@/data/portfolio";

export function FaqSection() {
  return (
    <section id="faq" className="border-b border-border">
      <div className="container-wrapper section-padding-y space-y-12">
        <FadeIn className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <p className="section-tagline">FAQ</p>
            <h2 className="heading-lg">Frequently asked questions</h2>
            <p className="text-base text-muted-foreground">
              Everything you need to know about working together.
            </p>
          </div>
          <Link href="/#contact" className={buttonVariants({ variant: "default" })}>
            Contact me
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
          {faqs.map((item, idx) => (
            <FadeIn key={item.question} delay={idx * 0.04} className="space-y-2">
              <h3 className="font-mono text-base font-semibold text-foreground">
                {item.question}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                {item.answer}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
