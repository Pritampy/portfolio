import { ContactSection } from "@/components/sections/contact-section";
import { siteConfig } from "@/data/portfolio";

export default function LegalPage() {
  return (
    <>
      <section className="border-b border-border">
        <div className="container-wrapper section-padding-y">
          <div className="mx-auto max-w-3xl space-y-8">
            <div className="space-y-3">
              <p className="section-tagline">LEGAL</p>
              <h1 className="heading-xl">Privacy Policy</h1>
              <p className="font-mono text-xs text-muted-foreground">
                Last updated: {siteConfig.copyrightYear}
              </p>
            </div>

            <div className="space-y-6 text-base leading-7 text-muted-foreground">
              <section className="space-y-2">
                <h2 className="font-mono text-lg font-semibold text-foreground">
                  1. Information Collected
                </h2>
                <p>
                  This portfolio website does not collect personal data automatically
                  beyond standard server access logs. If you reach out via email or
                  phone, your contact details are used solely to respond to your inquiry.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-mono text-lg font-semibold text-foreground">
                  2. Cookies &amp; Analytics
                </h2>
                <p>
                  No third-party advertising cookies or invasive tracking scripts are
                  used on this site.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="font-mono text-lg font-semibold text-foreground">
                  3. Contact
                </h2>
                <p>
                  For any privacy-related questions, contact{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
