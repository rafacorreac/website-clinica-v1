import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/ui/WhatsAppFab";
import { EspecialidadePageContent } from "./EspecialidadePageContent";
import { SPECIALTIES, getSpecialtyBySlug } from "@/lib/specialties";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const specialty = getSpecialtyBySlug(slug);
  if (!specialty) return {};
  return {
    title: `${specialty.name} — Clínica Vita`,
    description: specialty.shortDescription,
    openGraph: {
      title: `${specialty.name} — Clínica Vita`,
      description: specialty.longDescription.slice(0, 160),
      type: "website",
    },
  };
}

export default async function EspecialidadePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getSpecialtyBySlug(slug)) notFound();

  return (
    <>
      <Navbar />
      <EspecialidadePageContent slug={slug} />
      <Footer />
      <WhatsAppFab />
    </>
  );
}
