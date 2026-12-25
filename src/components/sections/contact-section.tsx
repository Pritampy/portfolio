import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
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

              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 rounded-lg p-2 transition-all duration-150 hover:bg-accent/50 active:scale-[0.99] active:bg-accent/70 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground">
                    <svg
                      className="size-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-mono text-sm font-medium text-foreground">
                      GitHub
                    </p>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      github.com/pritampy
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="mt-2 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden="true"
                />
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
