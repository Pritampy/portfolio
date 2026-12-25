import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { siteConfig } from "@/data/portfolio";

export function ContactSection() {
  const cleanPhone = siteConfig.contact.phone.replace(/[^+\d]/g, "");

  return (
    <section id="contact" className="border-b border-border">
      <div className="container-wrapper section-padding-y">
        <FadeIn className="flex flex-col justify-between gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="max-w-md space-y-4">
            <p className="section-tagline">CONTACT ME</p>
            <h2 className="heading-lg">Let&apos;s talk!</h2>
            <p className="text-base leading-7 text-muted-foreground lg:text-lg">
              {siteConfig.contact.responseNote}
            </p>
          </div>

          <div className="w-full max-w-xl rounded-xl border border-border bg-muted/40 p-6 md:p-10">
            <div className="flex flex-col gap-6">
              <a
                href={`tel:${cleanPhone}`}
                className="group flex items-start gap-4 rounded-lg p-2 transition-all duration-150 hover:bg-accent/50 active:scale-[0.99] active:bg-accent/70 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">
                    Call me
                  </p>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-start gap-4 rounded-lg p-2 transition-all duration-150 hover:bg-accent/50 active:scale-[0.99] active:bg-accent/70 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">
                    Write an email
                  </p>
                  <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {siteConfig.contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-lg p-2">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">
                    Location
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {siteConfig.contact.location}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
