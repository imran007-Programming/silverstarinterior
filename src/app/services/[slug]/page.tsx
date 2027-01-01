import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MosjidCarpetPageClient } from "@/components/pages/MosjidCarpetPageClient";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { getServiceBySlug, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} in Qatar`,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.slug}/`,
    },
    openGraph: {
      title: `${service.title} | Silver Star Interior Qatar`,
      description: service.shortDescription,
      url: `/services/${service.slug}/`,
      images: [
        {
          url: service.image,
          width: 1200,
          height: 800,
          alt: `${service.title} — Silver Star Interior Qatar`,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  if (service.slug === "mosjid-carpet") {
    return <MosjidCarpetPageClient />;
  }

  return <ServiceDetailClient service={service} />;
}
