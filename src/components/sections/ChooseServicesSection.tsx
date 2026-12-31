import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { getWhatsAppUrl, whyChooseUs } from "@/data/site";

export function ChooseServicesSection() {
  return (
    <section className="border-b border-border bg-surface py-16 sm:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-primary sm:text-[34px]">
            Choose Our Services
          </h2>
          <p className="mt-2.5 text-sm text-muted sm:text-base">
            Reliable home &amp; office interior specialists committed to clean
            craftsmanship and honest pricing.
          </p>
        </div>

        <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, idx) => {
            const isWhatsApp = idx % 2 === 1;
            return (
              <StaggerItem key={item.title} className="h-full">
                <div className="flex h-full flex-col items-center rounded-[12px] border border-border bg-surface p-6 text-center transition-colors hover:border-brand">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-faq text-secondary">
                    <DynamicIcon name={item.icon} className="h-6 w-6 stroke-[1.6]" />
                  </div>
                  <h3 className="text-[16px] font-semibold tracking-[-0.01em] text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-6">
                    {isWhatsApp ? (
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-[#fffdf9]"
                      >
                        <span>Call WhatsApp</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 rounded-full border border-primary px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-[#fffdf9]"
                      >
                        <span>Learn More</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
