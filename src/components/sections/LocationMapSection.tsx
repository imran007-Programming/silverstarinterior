import { MapPin, MessageCircle, Phone } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { Container } from "@/components/ui/Container";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export function LocationMapSection() {
  return (
    <section className="bg-surface-sand py-16 sm:py-24">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-secondary">
              Come Visit Or Book Home Service
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-primary sm:text-5xl lg:text-[52px]">
              Find us in Al Wakrah.
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Visit us at 993 Umm Bishr Street, Al Wakrah, or book a free home
              visit anywhere in Qatar.
            </p>
          </div>

          <div className="hidden text-right sm:block">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted">
              SERVICE COVERAGE
            </p>
            <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-primary">
              01
            </p>
          </div>
        </div>

        <FadeIn>
          <div className="grid overflow-hidden rounded-2xl border border-border bg-white shadow-xs lg:grid-cols-12">
            {/* Left Map Embed (~62%) */}
            <div className="min-h-[320px] bg-surface-sand lg:col-span-7 lg:min-h-[420px]">
              <iframe
                title="993 Umm Bishr Street, Al Wakrah, Qatar - Google Maps"
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0 lg:min-h-[420px]"
              />
            </div>

            {/* Right Editorial Info Panel (~38%) */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
              <div>
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-surface-faq text-secondary">
                  <MapPin className="h-5 w-5" />
                </div>

                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-brand">
                  {siteConfig.name}
                </p>
                <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.03em] text-primary sm:text-[32px]">
                  We&apos;d love to visit your space.
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  <span className="font-semibold text-primary">
                    {siteConfig.location}
                  </span>
                  <br />
                  Free on-site visits across Al Wakrah, Doha, West Bay, The
                  Pearl, Lusail &amp; all major areas in Qatar.
                </p>

                <div className="mt-5 space-y-2 text-sm">
                  <a
                    href={siteConfig.phoneHref}
                    className="flex items-center gap-2 font-semibold text-primary hover:text-secondary"
                  >
                    <Phone className="h-4 w-4 text-brand" />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                  <p className="text-xs text-muted">{siteConfig.workingHours}</p>
                </div>

                <div className="mt-6">
                  <EditorialLink href={siteConfig.mapUrl} external>
                    Open Directions on Google Maps
                  </EditorialLink>
                </div>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/35 px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:border-primary hover:bg-primary hover:text-[#fffdf9]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  <span>Message Us on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
