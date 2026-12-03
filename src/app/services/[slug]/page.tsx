import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CTA } from "@/components/sections/CTA";
import { ServiceDetailPage } from "@/components/sections/ServiceDetailPage";
import { ServiceEnquiryForm } from "@/components/sections/ServiceEnquiryForm";
import {
  SERVICE_SLUGS,
  SERVICE_SUBPAGES,
  type ServiceSlug,
} from "@/data/services";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_SUBPAGES[slug as ServiceSlug];

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.metaDescription,
  };
}

export default async function ServiceSubpage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_SUBPAGES[slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <ServiceDetailPage service={service} />
        <CTA />
        <ServiceEnquiryForm key={service.slug} defaultService={service.title} />
      </main>
      <Footer />
    </>
  );
}
