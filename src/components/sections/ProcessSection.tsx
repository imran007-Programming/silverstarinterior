import { StaggerContainer, StaggerItem } from "@/components/animations/StaggerGroup";
import { Container } from "@/components/ui/Container";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { EditorialLink } from "@/components/ui/EditorialLink";
import { getWhatsAppUrl, processSteps } from "@/data/site";

export function ProcessSection() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-16">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
              Before You Book
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.045em] text-primary sm:text-5xl lg:text-[54px]">
              Service, made clearer.
            </h2>
          </div>
          <EditorialLink href={getWhatsAppUrl()} external>
            Ask Our Team
          </EditorialLink>
        </div>

        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <StaggerItem key={item.step}>
              <div className="border-t border-border pt-6">
                <div className="mb-5 flex items-center justify-between text-primary">
                  <DynamicIcon name={item.icon} className="h-6 w-6 stroke-[1.5]" />
                  <span className="text-xs font-semibold tracking-[0.16em] text-brand">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-primary">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
