import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { ContactForm } from "@/components/sections/ContactForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & Free Site Visit",
  description:
    "Book a free on-site inspection and quotation for sofa upholstery, curtains, TV walls, wallpaper, painting, and flooring.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Book a Free Site Inspection"
        description="Have a room to refresh or a full villa to upgrade? Reach out by phone, WhatsApp, or the form below for a zero-obligation visit."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <Section variant="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info Sidebar */}
            <FadeIn className="space-y-4 lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  Direct Contact
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Prefer talking directly? Call or message us on WhatsApp with a
                  photo of your space for a quick estimate.
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        Phone / WhatsApp
                      </p>
                      <a
                        href={siteConfig.phoneHref}
                        className="font-semibold text-foreground hover:text-brand-dark"
                      >
                        {siteConfig.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-semibold text-foreground hover:text-brand-dark"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        Service Coverage
                      </p>
                      <p className="font-semibold text-foreground">
                        {siteConfig.location}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand-dark">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted">
                        Working Hours
                      </p>
                      <p className="font-semibold text-foreground">
                        {siteConfig.workingHours}
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="mt-8">
                  <Button
                    href={getWhatsAppUrl()}
                    variant="whatsapp"
                    size="lg"
                    external
                    className="w-full"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Instant WhatsApp Chat</span>
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
