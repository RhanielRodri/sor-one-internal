import { Hero } from "@/components/public/sor-home/hero";
import { SolutionCategories } from "@/components/public/sor-home/solution-categories";
import { ImplementationShowcase } from "@/components/public/sor-home/implementation-showcase";
import { Methodology } from "@/components/public/sor-home/methodology";
import { CommercialFaq } from "@/components/public/sor-home/commercial-faq";
import { FinalCta } from "@/components/public/sor-home/final-cta";

export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <SolutionCategories />
      <ImplementationShowcase />
      <Methodology />
      <CommercialFaq />
      <FinalCta />
    </>
  );
}
